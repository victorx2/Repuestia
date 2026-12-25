import * as XLSX from "xlsx";

const SPREADSHEET_RE = /\.(xlsx|xls)$/i;
const CSV_RE = /\.csv$/i;

export function isSupportedImportFile(name: string): boolean {
  return CSV_RE.test(name) || SPREADSHEET_RE.test(name);
}

/**
 * Lee CSV o Excel (.xlsx / .xls) y devuelve texto tabular
 * compatible con los parsers CSV existentes.
 */
export async function readTabularText(file: File): Promise<string> {
  const name = file.name || "";
  if (SPREADSHEET_RE.test(name)) {
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: "array", cellDates: true });
    const sheetName = wb.SheetNames[0];
    if (!sheetName) {
      throw new Error("El archivo Excel no tiene hojas.");
    }
    const sheet = wb.Sheets[sheetName];
    if (!sheet) {
      throw new Error("No se pudo leer la primera hoja del Excel.");
    }
    return XLSX.utils.sheet_to_csv(sheet);
  }

  if (CSV_RE.test(name) || file.type.includes("csv") || file.type === "text/plain") {
    return file.text();
  }

  throw new Error(
    "Formato no soportado. Usa CSV o Excel (.xlsx / .xls).",
  );
}

export const IMPORT_ACCEPT =
  ".csv,.xlsx,.xls,text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
