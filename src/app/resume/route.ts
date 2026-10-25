import { readFile } from "node:fs/promises"
import path from "node:path"
import { NextResponse } from "next/server"

export const dynamic = "force-static"
export const revalidate = false

export async function GET() {
  const filePath = path.join(process.cwd(), "public", "Resume", "Om_Resume.pdf")
  const fileBuffer = await readFile(filePath)

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Om_Patil_Resume.pdf"',
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
