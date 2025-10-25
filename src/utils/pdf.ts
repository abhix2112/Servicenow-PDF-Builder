import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { Layout, Block } from "./schema";

const PT_PER_MM = 2.83465;
const SIZES = { A4: { w: 210 * PT_PER_MM, h: 297 * PT_PER_MM }, Letter: { w: 612, h: 792 } };

export async function layoutToPdf(layout: Layout): Promise<Uint8Array> {
  const { page: p } = layout;
  const size = SIZES[p.size];
  const isPortrait = p.orientation === "portrait";
  const width = isPortrait ? size.w : size.h;
  const height = isPortrait ? size.h : size.w;

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([width, height]);
  const fontRegular = await pdf.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  for (const b of layout.blocks) {
    switch (b.type) {
      case "heading": {
        page.drawText(b.text ?? "", { x: b.x, y: height - b.y, size: b.fontSize ?? 20, font: fontBold, color: rgb(0,0,0) });
        break;
      }
      case "paragraph": {
        const text = b.text ?? "";
        const words = text.split(/\s+/);
        const maxWidth = b.width ?? (width - 2 * p.margin);
        let line = "", y = height - b.y, lh = (b.lineHeight ?? 1.3) * (b.fontSize ?? 12);

        const measure = (s: string) => fontRegular.widthOfTextAtSize(s, b.fontSize ?? 12);
        for (const w of words) {
          const test = line ? line + " " + w : w;
          if (measure(test) > maxWidth) {
            page.drawText(line, { x: b.x, y, size: b.fontSize ?? 12, font: fontRegular });
            y -= lh; line = w;
          } else line = test;
        }
        if (line) page.drawText(line, { x: b.x, y, size: b.fontSize ?? 12, font: fontRegular });
        break;
      }
      case "line": {
        page.drawLine({ start: { x: b.x1, y: height - b.y1 }, end: { x: b.x2, y: height - b.y2 }, thickness: b.thickness ?? 1 });
        break;
      }
      case "image": {
        const pngBytes = dataUrlToBytes(b.dataUrl);
        const img = await pdf.embedPng(pngBytes);
        page.drawImage(img, { x: b.x, y: height - b.y - b.height, width: b.width, height: b.height });
        break;
      }
    }
  }

  return await pdf.save();
}

function dataUrlToBytes(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(",")[1] || "";
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i=0;i<bin.length;i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
