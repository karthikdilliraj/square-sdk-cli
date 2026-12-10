/**
 * help.test.ts - Field-aware method help generated from the SDK declarations.
 */

import { describe, expect, test } from "bun:test";
import { generateMetadata } from "../scripts/generate-metadata.ts";
import { renderMethodHelp } from "../src/help.ts";
import { getMethodMetadata, METHOD_METADATA } from "../src/method-metadata.ts";

describe("field-aware help", () => {
  test("payments create lists required fields, types and nested paths", () => {
    const text = renderMethodHelp("payments", "create");

    expect(text).toContain("Method: payments create");
    expect(text).toContain("Creates a payment using the provided source.");
    expect(text).toContain("Request body fields (required fields marked *):");
    expect(text).toMatch(/\* sourceId\s+string/);
    expect(text).toMatch(/\* idempotencyKey\s+string/);
    expect(text).toMatch(/amountMoney\.amount\s+integer/);
    expect(text).toContain("Required fields: pass each with");
    // Generic flag guidance is preserved.
    expect(text).toContain("--<field.path>=<value>");
  });

  test("payments create prints a copyable JSON example", () => {
    const text = renderMethodHelp("payments", "create");
    const match = /^ {2}square payments create --json '([\s\S]*?)'\n\nGlobal flags:/m.exec(text);
    expect(match).not.toBeNull();

    const body = JSON.parse(match![1]!);
    expect(body.sourceId).toBeString();
    expect(body.idempotencyKey).toBeString();
    expect(body.amountMoney.amount).toBeNumber();
    expect(body.amountMoney.currency).toBe("USD");
  });

  test("customers list shows enum values for sort fields", () => {
    const text = renderMethodHelp("customers", "list");

    expect(text).toContain("sortField");
    expect(text).toContain("DEFAULT, CREATED_AT");
    expect(text).toContain("DESC, ASC");
    // Optional-only methods should not claim there are required fields.
    expect(text).not.toContain("Required fields: pass each");
  });

  test("catalog object upsert marks its request object required", () => {
    const text = renderMethodHelp("catalog object", "upsert");

    expect(text).toMatch(/\* object\s+CatalogObject/);
    expect(text).toContain("idempotencyKey");
    expect(text).toContain("Example:");
  });

  test("long enum lists are capped with a remainder note", () => {
    const text = renderMethodHelp("payments", "create");
    expect(text).toMatch(/amountMoney\.currency\s+string \(one of: .*more\)/);
  });

  test("methods without metadata keep generic structural help", () => {
    const text = renderMethodHelp("terminal actions", "create");

    expect(text).toContain("Method: terminal actions create");
    expect(text).not.toContain("Request body fields");
    expect(text).toContain("--<field.path> <value>");
    expect(text).toContain("Always pass a request object");
  });
});

describe("method metadata", () => {
  test("covers the common Payments, Customers and Catalog methods", () => {
    expect(Object.keys(METHOD_METADATA).length).toBeGreaterThanOrEqual(20);
    for (const key of [
      "payments create",
      "payments list",
      "customers create",
      "customers list",
      "catalog list",
      "catalog search",
      "catalog object upsert",
    ]) {
      expect(METHOD_METADATA[key]).toBeDefined();
    }
  });

  test("looks methods up by namespace path and name", () => {
    expect(getMethodMetadata("payments", "create")?.method).toBe("create");
    expect(getMethodMetadata("catalog object", "get")?.namespace).toBe("catalog object");
    expect(getMethodMetadata("payments", "nope")).toBeUndefined();
  });

  test("every example is JSON-serializable", () => {
    for (const metadata of Object.values(METHOD_METADATA)) {
      if (metadata.example === undefined) continue;
      expect(() => JSON.stringify(metadata.example)).not.toThrow();
    }
  });

  test("committed metadata is in sync with the installed SDK declarations", () => {
    expect(METHOD_METADATA).toEqual(generateMetadata());
  });
});
