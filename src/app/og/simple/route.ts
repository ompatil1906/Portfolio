import { renderSocialImage } from "../render-social-image"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  return renderSocialImage(
    searchParams.get("title"),
    searchParams.get("description")
  )
}
