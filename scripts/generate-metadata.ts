/**
 * generate-metadata.ts - Build curated method metadata from the installed
 * Square SDK's TypeScript declarations.
 *
 * The SDK ships `.d.ts` files for every API client, request type and enum, but
 * the schemas are erased at runtime. This script reads those declarations and
 * emits `src/method-metadata.ts` so `--help` can show request fields, required
 * markers, types, enums and a copyable JSON example for the most-used methods.
 *
 * Run it after upgrading the `square` dependency:
 *
 *   bun run generate:metadata
 */

import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export interface FieldMetadata {
  name: string;
  type: string;
  required: boolean;
  enum?: string[];
  description?: string;
  fields?: FieldMetadata[];
}

export interface MethodMetadata {
  namespace: string;
  method: string;
  description: string;
  fields: FieldMetadata[];
  example?: unknown;
}

interface NamespaceSpec {
  /** Command path segments, e.g. ["catalog", "object"]. */
  path: string[];
  /** Directory under `api/resources`, e.g. "catalog/resources/object". */
  dir: string;
}

/** Curated namespaces: the common Payments, Customers and Catalog commands. */
const NAMESPACES: NamespaceSpec[] = [
  { path: ["payments"], dir: "payments" },
  { path: ["customers"], dir: "customers" },
  { path: ["catalog"], dir: "catalog" },
  { path: ["catalog", "object"], dir: "catalog/resources/object" },
];

/** Expand object fields this many levels below the request object. */
const MAX_FIELD_DEPTH = 1;

interface RawField {
  name: string;
  optional: boolean;
  type: string;
  description?: string;
}

interface TypeInfo {
  /** Display type, e.g. "string", "Money", "array<string>". */
  display: string;
  /** Values when the type is a string enum. */
  enum?: string[];
  /** Interface fields when the type is an object we can describe. */
  fields?: RawField[];
  /** Type name behind `fields`, used for cycle protection. */
  named?: string;
}

const require = createRequire(import.meta.url);

function sdkRoot(): string {
  return dirname(require.resolve("square/package.json"));
}

function read(file: string): string {
  return readFileSync(file, "utf8");
}

/** Collapse a JSDoc block into prose, dropping tags and markdown links. */
function cleanDoc(doc: string): string {
  return doc
    .split("\n")
    .map((line) => line.replace(/^\s*\* ?/, "").trim())
    .filter((line) => !line.startsWith("@"))
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** First sentence (or a clipped snippet) for compact help output. */
function shorten(text: string, max = 140): string {
  if (!text) return "";
  const sentence = /^(.+?[.!?])(?:\s|$)/.exec(text)?.[1] ?? text;
  return sentence.length <= max ? sentence : `${sentence.slice(0, max - 1).trimEnd()}…`;
}

/** Find the index just past the matching close brace. */
function matchBrace(text: string, openIndex: number, open = "{", close = "}"): number {
  let depth = 0;
  let quote: string | undefined;
  for (let i = openIndex; i < text.length; i++) {
    const char = text[i];
    if (quote) {
      if (char === "\\") i++;
      else if (char === quote) quote = undefined;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === open) {
      depth++;
    } else if (char === close) {
      depth--;
      if (depth === 0) return i + 1;
    }
  }
  return text.length;
}

/** Extract the body of `export interface Name { ... }`. */
function interfaceBody(text: string, name: string): string | undefined {
  const pattern = new RegExp(`export interface\\s+${name}\\b[^{]*\\{`);
  const match = pattern.exec(text);
  if (!match) return undefined;
  const start = match.index + match[0].length;
  const end = matchBrace(text, start - 1) - 1;
  return text.slice(start, end);
}

/**
 * Parse interface members. Handles JSDoc, optional markers and nested
 * declaration types; index signatures and methods are skipped.
 */
function parseFields(body: string): RawField[] {
  const fields: RawField[] = [];
  let i = 0;
  let doc = "";

  const skipWhitespace = () => {
    while (i < body.length && /\s/.test(body[i]!)) i++;
  };

  while (i < body.length) {
    skipWhitespace();
    if (i >= body.length) break;

    if (body.startsWith("/**", i)) {
      const end = body.indexOf("*/", i + 3);
      doc = end === -1 ? "" : body.slice(i + 3, end);
      i = end === -1 ? body.length : end + 2;
      continue;
    }
    if (body.startsWith("//", i)) {
      const end = body.indexOf("\n", i);
      i = end === -1 ? body.length : end + 1;
      continue;
    }

    // Skip index signatures and anything that is not a plain member.
    if (body[i] === "[" || body[i] === "}") {
      const end = body.indexOf(";", i);
      i = end === -1 ? body.length : end + 1;
      doc = "";
      continue;
    }

    const nameMatch = /^[A-Za-z_$][\w$]*/.exec(body.slice(i));
    if (!nameMatch) {
      i++;
      doc = "";
      continue;
    }

    const name = nameMatch[0];
    i += name.length;
    skipWhitespace();

    let optional = false;
    if (body[i] === "?") {
      optional = true;
      i++;
      skipWhitespace();
    }
    if (body[i] !== ":") {
      const end = body.indexOf(";", i);
      i = end === -1 ? body.length : end + 1;
      doc = "";
      continue;
    }
    i++; // colon
    skipWhitespace();

    const typeStart = i;
    let depth = 0;
    let quote: string | undefined;
    while (i < body.length) {
      const char = body[i]!;
      if (quote) {
        if (char === "\\") i++;
        else if (char === quote) quote = undefined;
      } else if (char === '"' || char === "'") {
        quote = char;
      } else if (char === "{" || char === "[" || char === "(" || char === "<") {
        depth++;
      } else if (char === "}" || char === "]" || char === ")" || char === ">") {
        depth = Math.max(0, depth - 1);
      } else if (char === ";" && depth === 0) {
        break;
      }
      i++;
    }

    const type = body.slice(typeStart, i).trim();
    if (type) {
      fields.push({
        name,
        optional,
        type,
        description: shorten(cleanDoc(doc)),
      });
    }
    if (body[i] === ";") i++;
    doc = "";
  }

  return fields;
}

interface EnumDeclaration {
  values: string[];
}

const declarationCache = new Map<string, RawField[] | EnumDeclaration | null>();

/** Resolve a type declaration name from `api/types`. */
function loadDeclaration(name: string): RawField[] | EnumDeclaration | null {
  if (declarationCache.has(name)) return declarationCache.get(name)!;

  const file = join(sdkRoot(), "api", "types", `${name}.d.ts`);
  let text: string;
  try {
    text = read(file);
  } catch {
    declarationCache.set(name, null);
    return null;
  }

  const constBody = new RegExp(`export declare const ${name}:\\s*\\{([\\s\\S]*?)\\n\\};`).exec(
    text,
  );
  if (constBody) {
    const values = [...constBody[1]!.matchAll(/readonly\s+\w+:\s*"([^"]*)"/g)].map((m) => m[1]!);
    if (values.length > 0) {
      const declaration = { values };
      declarationCache.set(name, declaration);
      return declaration;
    }
  }

  const alias = new RegExp(`export type\\s+${name}\\s*=([\\s\\S]*?);`).exec(text);
  if (alias) {
    const typeText = alias[1]!.trim();
    const literals = [...typeText.matchAll(/"([^"]*)"/g)].map((m) => m[1]!);
    if (literals.length > 0 && /^[\s"|]+$/.test(typeText)) {
      const declaration = { values: literals };
      declarationCache.set(name, declaration);
      return declaration;
    }
  }

  const body = interfaceBody(text, name);
  const declaration = body === undefined ? null : parseFields(body);
  declarationCache.set(name, declaration);
  return declaration;
}

function splitUnion(type: string): string[] {
  const parts: string[] = [];
  let current = "";
  let depth = 0;
  let quote: string | undefined;
  for (let i = 0; i < type.length; i++) {
    const char = type[i]!;
    if (quote) {
      current += char;
      if (char === "\\") {
        current += type[i + 1] ?? "";
        i++;
      } else if (char === quote) {
        quote = undefined;
      }
    } else if (char === '"' || char === "'") {
      quote = char;
      current += char;
    } else if (char === "<" || char === "(" || char === "[" || char === "{") {
      depth++;
      current += char;
    } else if (char === ">" || char === ")" || char === "]" || char === "}") {
      depth--;
      current += char;
    } else if (char === "|" && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  parts.push(current.trim());
  return parts.filter(Boolean);
}

function describeType(raw: string): TypeInfo {
  let type = raw.trim();

  if (type.startsWith("(") && type.endsWith(")")) type = type.slice(1, -1).trim();

  const union = splitUnion(type);
  if (union.length > 1) {
    const meaningful = union.filter((part) => part !== "null" && part !== "undefined");
    const literals = meaningful
      .map((part) => /^"([^"]*)"$/.exec(part)?.[1] ?? /^'([^']*)'$/.exec(part)?.[1])
      .filter((value): value is string => value !== undefined);

    if (literals.length > 0 && literals.length === meaningful.length) {
      return { display: "string", enum: literals };
    }
    if (meaningful.length === 1) return describeType(meaningful[0]!);

    const display = meaningful
      .map((part) => describeType(part).display)
      .filter((part, index, all) => all.indexOf(part) === index)
      .join(" | ");
    return { display };
  }

  if (type === "bigint") return { display: "integer" };
  if (type === "number") return { display: "number" };
  if (type === "boolean") return { display: "boolean" };
  if (type === "string") return { display: "string" };
  if (type === "unknown" || type === "any") return { display: "any" };
  if (type === "null" || type === "undefined") return { display: type };
  if (type === "Date") return { display: "date" };

  const array = /^(?:Array|ReadonlyArray)<(.+)>$/.exec(type);
  if (array) {
    const item = describeType(array[1]!);
    return { display: `array<${item.display}>` };
  }
  if (type.endsWith("[]")) {
    const item = describeType(type.slice(0, -2));
    return { display: `array<${item.display}>` };
  }

  if (type.startsWith("{")) {
    const body = type.slice(1, -1);
    return { display: "object", fields: parseFields(body) };
  }

  if (/^Record<.*>$/.test(type)) return { display: "object" };

  const named = /^(?:Square\.)?([A-Za-z_$][\w$]*)$/.exec(type)?.[1];
  if (named) {
    const declaration = loadDeclaration(named);
    if (!Array.isArray(declaration) && declaration && "values" in declaration) {
      return { display: "string", enum: declaration.values };
    }
    if (Array.isArray(declaration)) {
      return { display: named, fields: declaration, named };
    }
    return { display: type.startsWith("Square.") ? named : type };
  }

  return { display: type.replace(/^Square\./, "") };
}

function buildFields(rawFields: RawField[], depth: number, seen: Set<string>): FieldMetadata[] {
  const fields: FieldMetadata[] = [];

  for (const raw of rawFields) {
    const info = describeType(raw.type);
    const field: FieldMetadata = {
      name: raw.name,
      type: info.display,
      required: !raw.optional,
    };
    if (info.enum) field.enum = info.enum;
    if (raw.description) field.description = raw.description;

    if (info.fields && depth < MAX_FIELD_DEPTH) {
      const key = info.named ?? raw.name;
      if (!seen.has(key)) {
        field.fields = buildFields(info.fields, depth + 1, new Set([...seen, key]));
      }
    }

    fields.push(field);
  }

  return fields;
}

/** Minimal request body made from required fields when no SDK example exists. */
function skeleton(fields: FieldMetadata[]): Record<string, unknown> | undefined {
  const body: Record<string, unknown> = {};
  for (const field of fields) {
    if (!field.required) continue;
    if (field.enum && field.enum.length > 0) body[field.name] = field.enum[0];
    else if (field.type === "integer" || field.type === "number") body[field.name] = 1;
    else if (field.type === "boolean") body[field.name] = true;
    else if (field.type === "string") body[field.name] = field.name;
    else if (field.fields) body[field.name] = skeleton(field.fields) ?? {};
    else if (field.type.startsWith("array<")) body[field.name] = [];
    else body[field.name] = {};
  }
  return Object.keys(body).length > 0 ? body : undefined;
}

/* -------------------------------------------------------------------------- */
/* Tiny parser for the SDK's `@example` object literals.                       */
/* -------------------------------------------------------------------------- */

type ExampleValue = null | boolean | number | string | ExampleValue[] | ExampleObject;
interface ExampleObject {
  [key: string]: ExampleValue;
}

function parseExampleLiteral(source: string): ExampleValue | undefined {
  let i = 0;

  const skip = () => {
    while (i < source.length && /\s/.test(source[i]!)) i++;
  };
  const fail = (): never => {
    throw new Error("unsupported example literal");
  };
  const expect = (char: string) => {
    skip();
    if (source[i] !== char) fail();
    i++;
  };

  const parseString = (): string => {
    const quote = source[i];
    if (quote !== '"' && quote !== "'") fail();
    i++;
    let value = "";
    while (i < source.length) {
      const char = source[i++]!;
      if (char === "\\") {
        const next = source[i++]!;
        if (next === "n") value += "\n";
        else if (next === "t") value += "\t";
        else if (next === "r") value += "\r";
        else value += next;
      } else if (char === quote) {
        return value;
      } else {
        value += char;
      }
    }
    return fail();
  };

  const parseNumber = (): number => {
    const match = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(source.slice(i));
    if (!match) return fail();
    i += match[0].length;
    return Number(match[0]);
  };

  const parseIdentifier = (): string => {
    const match = /^[A-Za-z_$][\w$]*/.exec(source.slice(i));
    if (!match) return fail();
    i += match[0].length;
    return match[0];
  };

  const parseValue = (): ExampleValue => {
    skip();
    const char = source[i];
    if (char === "{") {
      i++;
      const object: ExampleObject = {};
      skip();
      if (source[i] === "}") {
        i++;
        return object;
      }
      for (;;) {
        skip();
        const key = source[i] === '"' || source[i] === "'" ? parseString() : parseIdentifier();
        expect(":");
        object[key] = parseValue();
        skip();
        if (source[i] === ",") {
          i++;
          continue;
        }
        expect("}");
        return object;
      }
    }
    if (char === "[") {
      i++;
      const array: ExampleValue[] = [];
      skip();
      if (source[i] === "]") {
        i++;
        return array;
      }
      for (;;) {
        array.push(parseValue());
        skip();
        if (source[i] === ",") {
          i++;
          continue;
        }
        expect("]");
        return array;
      }
    }
    if (char === '"' || char === "'") return parseString();
    if (char === "-" || (char !== undefined && /[0-9]/.test(char))) return parseNumber();

    const identifier = parseIdentifier();
    if (identifier === "true") return true;
    if (identifier === "false") return false;
    if (identifier === "null" || identifier === "undefined") return null;
    if (identifier === "BigInt") {
      expect("(");
      skip();
      const value = source[i] === '"' || source[i] === "'" ? parseString() : String(parseNumber());
      expect(")");
      return Number(value);
    }
    return fail();
  };

  try {
    const value = parseValue();
    skip();
    return i >= source.length ? value : undefined;
  } catch {
    return undefined;
  }
}

function extractExample(doc: string): ExampleValue | undefined {
  const example = /@example\s*([\s\S]*?)(?=\n\s*\*\s*@|$)/.exec(doc);
  if (!example) return undefined;

  const code = example[1]!
    .split("\n")
    .map((line) => line.replace(/^\s*\* ?/, ""))
    .join("\n")
    .trim();

  const open = code.indexOf("(");
  const close = code.lastIndexOf(")");
  if (open === -1 || close <= open) return undefined;

  const literal = code.slice(open + 1, close).trim();
  if (!literal) return undefined;
  return parseExampleLiteral(literal);
}

interface ParsedMethod {
  name: string;
  requestType: string;
  doc: string;
  example?: ExampleValue;
}

function parseClientMethods(file: string): ParsedMethod[] {
  const text = read(file);
  const methods: ParsedMethod[] = [];
  const pattern = /\/\*\*([\s\S]*?)\*\/\s*(?:public\s+)?([A-Za-z_$][\w$]*)\(([^)]*request[^)]*)\)/g;

  for (const match of text.matchAll(pattern)) {
    const doc = match[1]!;
    const name = match[2]!;
    const params = match[3]!;
    if (!/\brequest\??:/.test(params)) continue;

    const requestType = /@param\s+\{Square(?:\.[\w$]+)*\.([A-Za-z_$][\w$]*)\}\s+request\b/.exec(
      doc,
    )?.[1];
    if (!requestType) continue;

    methods.push({
      name,
      requestType,
      doc,
      example: extractExample(doc),
    });
  }

  return methods;
}

function methodDescription(doc: string): string {
  return shorten(cleanDoc(doc), 220);
}

function requestFields(requestsDir: string, requestType: string): RawField[] {
  const file = join(requestsDir, `${requestType}.d.ts`);
  const body = interfaceBody(read(file), requestType);
  return body === undefined ? [] : parseFields(body);
}

export function generateMetadata(): Record<string, MethodMetadata> {
  const root = sdkRoot();
  const metadata: Record<string, MethodMetadata> = {};

  for (const spec of NAMESPACES) {
    const clientDir = join(root, "api", "resources", spec.dir, "client");
    const requestsDir = join(clientDir, "requests");
    const namespace = spec.path.join(" ");

    for (const method of parseClientMethods(join(clientDir, "Client.d.ts"))) {
      let rawFields: RawField[];
      try {
        rawFields = requestFields(requestsDir, method.requestType);
      } catch {
        continue;
      }

      const fields = buildFields(rawFields, 0, new Set());
      const example = method.example ?? skeleton(fields);
      const entry: MethodMetadata = {
        namespace,
        method: method.name,
        description: methodDescription(method.doc),
        fields,
      };
      if (example !== undefined) entry.example = example;
      metadata[`${namespace} ${method.name}`] = entry;
    }
  }

  return metadata;
}

const HEADER = `/**
 * method-metadata.ts - GENERATED FILE, DO NOT EDIT.
 *
 * Field metadata for common Payments, Customers and Catalog methods, generated
 * from the installed Square SDK declarations by scripts/generate-metadata.ts.
 * Regenerate after upgrading the SDK: bun run generate:metadata
 */

export interface FieldMetadata {
  name: string;
  type: string;
  required: boolean;
  enum?: string[];
  description?: string;
  fields?: FieldMetadata[];
}

export interface MethodMetadata {
  namespace: string;
  method: string;
  description: string;
  fields: FieldMetadata[];
  example?: unknown;
}

/** Keyed by "<namespace path> <method>", e.g. "payments create". */
export const METHOD_METADATA: Record<string, MethodMetadata> = `;

function renderSource(metadata: Record<string, MethodMetadata>): string {
  return `${HEADER}${JSON.stringify(metadata, null, 2)};\n\nexport function getMethodMetadata(
  namespace: string,
  method: string,
): MethodMetadata | undefined {
  return METHOD_METADATA[\`\${namespace} \${method}\`];
}
`;
}

export function renderMetadataSource(): string {
  return renderSource(generateMetadata());
}

if (import.meta.main) {
  const out = fileURLToPath(new URL("../src/method-metadata.ts", import.meta.url));
  writeFileSync(out, renderMetadataSource());
  const count = Object.keys(generateMetadata()).length;
  console.log(`Wrote ${out} (${count} methods)`);
}
