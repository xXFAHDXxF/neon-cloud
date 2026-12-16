/** تنزيل ملفات (JSON / CSV / TXT) من المتصفح دون أي اعتماد خارجي. */
export function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function downloadJson(data: unknown, prefix: string): void {
  downloadBlob(
    `${prefix}-${Date.now()}.json`,
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
  );
}

export function downloadText(filename: string, content: string, mime = "text/plain;charset=utf-8"): void {
  downloadBlob(filename, new Blob([content], { type: mime }));
}

/** CSV بترميز UTF-8 مع BOM ليعمل مع Excel العربية. */
export function downloadCsv(filename: string, headers: string[], rows: (string | number)[][]): void {
  const escape = (cell: string | number) => `"${String(cell).replace(/"/g, '""')}"`;
  const body = rows.map((row) => row.map(escape).join(",")).join("\n");
  downloadText(filename, `\uFEFF${headers.map(escape).join(",")}\n${body}`, "text/csv;charset=utf-8;");
}
