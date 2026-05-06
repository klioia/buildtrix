export interface ExportPayload {
  title: string;
  html: string;
}

export function toHtml(payload: ExportPayload) {
  return payload.html;
}

export async function toDocx(_payload: ExportPayload) {
  return Buffer.from("BUILDTRIX DOCX placeholder");
}

export async function toPdf(_payload: ExportPayload) {
  return Buffer.from("BUILDTRIX PDF placeholder");
}
