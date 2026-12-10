/**
 * help.ts - Render help text from the namespace tree.
 */

import type { NamespaceNode } from "./introspect.ts";
import { type FieldMetadata, getMethodMetadata, type MethodMetadata } from "./method-metadata.ts";

const GLOBAL_FLAGS = `
Global flags:
  --profile <name>      Use a named profile from config
  --token <token>       Square API access token
  --env <environment>   "sandbox" or "production" (default: sandbox)
  --json <json>         JSON body for the request (@file or - for stdin)
  --json-output         Output as compact JSON (no pretty print)
  --stream              Stream pageable results as NDJSON (one item per line)
  --raw-page            Return a single raw page (with its cursor) instead of auto-paging
  --dry-run             Print the request that would be sent, without sending it
  --max-items <n>       Stop paging after n items
  --max-pages <n>       Stop paging after n pages
  --timeout <seconds>   HTTP timeout per request (SDK default if omitted)
  --retry <n>           Retry failed requests n times (SDK default: 2; 0 disables)
  --select <a,b.c>      Keep only these fields in the output
  --table               Render a list result as an aligned table
  --csv                 Render a list result as CSV (header row + one row per item)
  --output <file>       Write the result to a file instead of stdout
  --yes                 Skip the confirmation for write calls in production
  --verbose             Print request diagnostics and full error details to stderr
  --keychain            Store/lookup the token in the OS keychain (config set)
  --offline             Skip the API check (doctor)
  --version             Print the CLI and Square SDK versions
  --help                Show this help message
`.trim();

/** Cap long enum lists so help stays readable; the full list stays in metadata. */
const MAX_ENUM_VALUES_SHOWN = 12;

/**
 * Render root help: lists all namespaces and the "config" built-in.
 */
export function renderRootHelp(tree: NamespaceNode): string {
  const lines: string[] = [];
  lines.push("Square SDK CLI");
  lines.push("");
  lines.push("Usage:");
  lines.push("  square <namespace> <method> [--json <body>] [--field value] [flags]");
  lines.push("  square config <subcommand> [args]");
  lines.push("");
  lines.push("Namespaces:");

  const namespaces = [...tree.children.keys()].sort();
  for (const ns of namespaces) {
    lines.push(`  ${ns}`);
  }

  lines.push("");
  lines.push("Built-in commands:");
  lines.push("  config set <profile> [--token <tok>|-] --env <env> Create/update a profile");
  lines.push("                                                    (omit --token to be prompted)");
  lines.push("  config get <profile>                              Show profile (token masked)");
  lines.push(
    "  config list                                       List profiles (* marks the default)",
  );
  lines.push("  config use <profile>                              Set default profile");
  lines.push("  config remove <profile>                           Delete a profile");
  lines.push(
    "  whoami                                            Show the merchant for the current token",
  );
  lines.push(
    "  search <term>                                     Find namespaces and methods by name",
  );
  lines.push("  completion <bash|zsh|fish>                        Print a shell completion script");
  lines.push(
    "  doctor                                            Check config, auth and API reachability",
  );
  lines.push("");
  lines.push(GLOBAL_FLAGS);

  return lines.join("\n");
}

/**
 * Render namespace help: lists sub-namespaces and methods.
 */
export function renderNamespaceHelp(node: NamespaceNode, path: string = node.name): string {
  const lines: string[] = [];
  lines.push(`Namespace: ${path}`);
  lines.push("");

  if (node.children.size > 0) {
    lines.push("Sub-namespaces:");
    for (const [name] of node.children) {
      lines.push(`  ${path} ${name}`);
    }
    lines.push("");
  }

  if (node.methods.size > 0) {
    lines.push("Methods:");
    for (const [name] of node.methods) {
      lines.push(`  ${path} ${name}`);
    }
    lines.push("");
  }

  lines.push(GLOBAL_FLAGS);

  return lines.join("\n");
}

/** Shared request-body guidance for every method help page. */
function requestOptionLines(): string[] {
  return [
    "Request options:",
    "  --json '<json>'              Full request body as JSON (@file or - for stdin)",
    "  --<field.path> <value>       Set a field in the request by dotted path",
    "                               e.g. --amountMoney.amount 100",
    "  --<field.path>:str <value>   Same, but keep the value a string (no JSON coercion)",
    "                               e.g. --address.postalCode:str 94103",
    "  --<field.path>=<value>       Same, for values that start with -- (e.g. --note=--hi)",
    "",
    "Always pass a request object (even if it is empty).",
    "",
  ];
}

interface FieldRow {
  label: string;
  depth: number;
  field: FieldMetadata;
}

/** Flatten nested objects into dotted paths, e.g. `amountMoney.amount`. */
function collectRows(fields: FieldMetadata[], prefix = "", depth = 0): FieldRow[] {
  const rows: FieldRow[] = [];
  for (const field of fields) {
    const label = prefix ? `${prefix}.${field.name}` : field.name;
    rows.push({ label, depth, field });
    if (field.fields && field.fields.length > 0) {
      rows.push(...collectRows(field.fields, label, depth + 1));
    }
  }
  return rows;
}

function typeText(field: FieldMetadata): string {
  if (!field.enum || field.enum.length === 0) return field.type;
  const shown = field.enum.slice(0, MAX_ENUM_VALUES_SHOWN);
  const remainder = field.enum.length - shown.length;
  const suffix = remainder > 0 ? `, … ${remainder} more` : "";
  return `${field.type} (one of: ${shown.join(", ")}${suffix})`;
}

/** Render the metadata-driven request-field table. */
function renderFieldTable(fields: FieldMetadata[]): string[] {
  const rows = collectRows(fields);
  if (rows.length === 0) return [];

  const width = Math.max(...rows.map((row) => row.label.length + row.depth * 2));
  const lines = ["Request body fields (required fields marked *):"];
  for (const row of rows) {
    const marker = row.field.required ? "*" : " ";
    const rendered = `${"  ".repeat(row.depth)}${row.label}`.padEnd(width);
    const description = row.field.description ? `  — ${row.field.description}` : "";
    lines.push(`  ${marker} ${rendered}  ${typeText(row.field)}${description}`);
  }
  lines.push("");
  if (rows.some((row) => row.field.required)) {
    lines.push("Required fields: pass each with --<field.path> <value> or in --json.");
    lines.push("");
  }
  return lines;
}

/** Render the copyable `--json` example. */
function renderExample(namespaceName: string, methodName: string, example: unknown): string[] {
  const json = JSON.stringify(example, null, 2);
  if (json === undefined) return [];

  // Keep the pretty JSON inside a single-quoted shell string. Apostrophes in
  // values are escaped so the printed command stays copyable.
  const escaped = json.replace(/'/g, "'\\''");
  const indented = escaped.split("\n").map((line) => `  ${line}`);

  const lines = [
    "Example:",
    `  square ${namespaceName} ${methodName} --json '${indented[0]!.trimStart()}`,
  ];
  for (let i = 1; i < indented.length; i++) lines.push(indented[i]!);
  lines[lines.length - 1] += "'";
  lines.push("");
  return lines;
}

/**
 * Render method help. Methods with generated SDK metadata get a field table,
 * required markers, types, enums and a copyable JSON example; everything else
 * keeps the generic structural help.
 */
export function renderMethodHelp(
  namespaceName: string,
  methodName: string,
  metadata: MethodMetadata | undefined = getMethodMetadata(namespaceName, methodName),
): string {
  const lines: string[] = [];
  lines.push(`Method: ${namespaceName} ${methodName}`);
  lines.push("");

  if (metadata?.description) {
    lines.push(metadata.description);
    lines.push("");
  }

  lines.push("Usage:");
  lines.push(`  square ${namespaceName} ${methodName} [options]`);
  lines.push("");

  if (metadata && metadata.fields.length > 0) {
    lines.push(...renderFieldTable(metadata.fields));
  }

  lines.push(...requestOptionLines());

  if (metadata?.example !== undefined) {
    lines.push(...renderExample(namespaceName, methodName, metadata.example));
  }

  lines.push(GLOBAL_FLAGS);

  return lines.join("\n");
}
