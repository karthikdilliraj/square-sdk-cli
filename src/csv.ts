/**
 * csv.ts - Render list results as CSV (RFC 4180-style quoting).
 */

import { bigIntReplacer, getPath } from "./output.ts";

/**
 * Quote a CSV cell when it contains a delimiter, quote, line break, or
 * leading/trailing whitespace. Embedded quotes are doubled.
 */
export function escapeCsvCell(value: string): string {
  if (/[",\r\n]/.test(value) || /^\s|\s$/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** Convert a row value to its CSV cell text. Objects are JSON-encoded. */
export function csvCellValue(value: unknown): string {
  if (value === undefined || value === null) return "";
  if (typeof value === "bigint") return value.toString();
  if (typeof value === "object") return JSON.stringify(value, bigIntReplacer);
  return String(value);
}

function inferColumns(rows: unknown[]): string[] {
  const first = rows[0];
  if (first === null || typeof first !== "object" || Array.isArray(first)) return [];
  return Object.keys(first as Record<string, unknown>);
}

/**
 * Render rows as CSV: a header row followed by one row per item.
 * Columns come from the selected dotted paths, or the first row's keys.
 * Returns an empty string when there are no rows and no columns.
 */
export function toCsv(rows: unknown[], columns?: string[]): string {
  const keys = columns && columns.length > 0 ? columns : inferColumns(rows);
  if (keys.length === 0) return "";

  const lines = [keys.map(escapeCsvCell).join(",")];
  for (const row of rows) {
    lines.push(keys.map((key) => escapeCsvCell(csvCellValue(getPath(row, key)))).join(","));
  }
  return lines.join("\n");
}
