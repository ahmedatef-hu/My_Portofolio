import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CV_CANDIDATES = [
  path.join(process.cwd(), "public", "cv", "Ahmed_Atef_FullStack_CV.pdf"),
  path.join(
    process.cwd(),
    "public",
    "assets",
    "aistudio",
    "Ahmed_Atef_FullStack_CV-v5_6838e4c6.pdf"
  ),
];

export async function GET() {
  for (const filePath of CV_CANDIDATES) {
    try {
      const fileBuffer = await readFile(filePath);
      const isPdf =
        fileBuffer.byteLength > 4 &&
        fileBuffer[0] === 0x25 && // %
        fileBuffer[1] === 0x50 && // P
        fileBuffer[2] === 0x44 && // D
        fileBuffer[3] === 0x46; // F

      if (!isPdf) continue;

      return new NextResponse(new Uint8Array(fileBuffer), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="Ahmed_Atef_FullStack_CV.pdf"',
          "Content-Length": String(fileBuffer.byteLength),
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch {
      // Try next candidate
    }
  }

  return NextResponse.json({ error: "CV file not found" }, { status: 404 });
}
