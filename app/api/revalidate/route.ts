import { parseBody } from 'next-sanity/webhook'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  const key = process.env.SANITY_REVALIDATE_SECRET
  if (!key) return new Response(null, { status: 404 })
  try {
    const { isValidSignature, body } = await parseBody(request, key)
    if (!isValidSignature || !body) return new Response(null, { status: 401 })
    revalidateTag('ministry', { expire: 0 })
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')
    return Response.json({ refreshed: true })
  } catch {
    return new Response(null, { status: 400 })
  }
}
