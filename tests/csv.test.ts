/**
 * csv.test.ts - CSV rendering, escaping and column selection.
 */

import { describe, expect, test } from "bun:test";
import { csvCellValue, escapeCsvCell, toCsv } from "../src/csv.ts";

describe("escapeCsvCell", () => {
  test("leaves plain values untouched", () => {
    expect(escapeCsvCell("hello")).toBe("hello");
    expect(escapeCsvCell("USD")).toBe("USD");
    expect(escapeCsvCell("")).toBe("");
  });

  test("quotes values containing commas, quotes or line breaks", () => {
    expect(escapeCsvCell("a,b")).toBe('"a,b"');
    expect(escapeCsvCell('say "hi"')).toBe('"say ""hi"""');
    expect(escapeCsvCell("line one\nline two")).toBe('"line one\nline two"');
    expect(escapeCsvCell("line one\r\nline two")).toBe('"line one\r\nline two"');
  });

  test("quotes leading and trailing whitespace", () => {
    expect(escapeCsvCell(" leading")).toBe('" leading"');
    expect(escapeCsvCell("trailing ")).toBe('"trailing "');
  });
});

describe("csvCellValue", () => {
  test("renders scalars", () => {
    expect(csvCellValue("x")).toBe("x");
    expect(csvCellValue(10)).toBe("10");
    expect(csvCellValue(true)).toBe("true");
  });

  test("renders bigint without an n suffix", () => {
    expect(csvCellValue(BigInt(1000))).toBe("1000");
  });

  test("renders empty cells for null and undefined", () => {
    expect(csvCellValue(null)).toBe("");
    expect(csvCellValue(undefined)).toBe("");
  });

  test("JSON-encodes objects and arrays", () => {
    expect(csvCellValue({ amount: 100, currency: "USD" })).toBe('{"amount":100,"currency":"USD"}');
    expect(csvCellValue([1, 2])).toBe("[1,2]");
  });
});

describe("toCsv", () => {
  test("emits a header row and one row per item", () => {
    const text = toCsv([
      { id: "1", name: "Ada" },
      { id: "2", name: "Grace" },
    ]);
    expect(text).toBe("id,name\n1,Ada\n2,Grace");
  });

  test("uses selected dotted paths as columns", () => {
    const text = toCsv(
      [
        { id: "1", amount_money: { amount: 100 } },
        { id: "2", amount_money: { amount: 200 } },
      ],
      ["id", "amount_money.amount"],
    );
    expect(text).toBe("id,amount_money.amount\n1,100\n2,200");
  });

  test("escapes every cell, including headers and nested JSON", () => {
    const text = toCsv(
      [{ id: "a,b", meta: { note: "x,y" }, missing: undefined }],
      ["id", "meta", "missing"],
    );
    expect(text).toBe('id,meta,missing\n"a,b","{""note"":""x,y""}",');
  });

  test("infers columns from the first row only", () => {
    const text = toCsv([{ id: "1" }, { id: "2", extra: true }]);
    expect(text).toBe("id\n1\n2");
  });

  test("returns an empty header for empty rows with selected columns", () => {
    expect(toCsv([], ["id", "name"])).toBe("id,name");
  });

  test("returns an empty string for no rows and no columns", () => {
    expect(toCsv([])).toBe("");
  });
});
