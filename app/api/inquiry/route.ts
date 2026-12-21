import { mailSettings } from '@/lib/mail'
import { z } from 'zod'
const inquiry = z
  .object({
    name: z
      .string()
      .trim()
      .min(2)
      .max(100)
      .regex(/^[^\r\n]+$/),
    email: z.email().max(254),
    message: z.string().trim().min(10).max(3000),
    website: z.literal(''),
  })
  .strict()
// A small process-local backstop. Also apply edge limits on distributed hosts.
const attempts = new Map<string, number[]>()
function limited(req: Request) {
  const ip =
    req.headers.get('x-real-ip') ||
    req.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() ||
    'local'
  const now = Date.now()
  const recent = (attempts.get(ip) || []).filter((t) => t > now - 600000)
  if (recent.length >= 5) return true
  if (attempts.size >= 5000) attempts.delete(attempts.keys().next().value!)
  attempts.set(ip, [...recent, now])
  return false
}
export async function POST(req: Request) {
  const error = (error: string, status: number) => Response.json({ error }, { status })
  const settings = mailSettings()
  if (!settings) return error('Online inquiries are currently unavailable.', 503)
  const origin = req.headers.get('origin')
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== req.headers.get('host')))
    return error('Request denied.', 403)
  if (
    !req.headers.get('content-type')?.startsWith('application/json') ||
    Number(req.headers.get('content-length')) > 16000
  )
    return error('Invalid request.', 400)
  if (limited(req)) return error('Too many attempts. Please wait ten minutes.', 429)
  const result = inquiry.safeParse(await req.json().catch(() => null))
  if (!result.success) return error('Check your name, email and message length.', 400)
  const { name, email, message } = result.data
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + settings.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: settings.from,
        to: [settings.to],
        reply_to: email,
        subject: 'PIETAS website inquiry',
        text: name + ' <' + email + '>\n\n' + message,
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (response.ok && (await response.json()).id) return Response.json({ accepted: true })
  } catch {}
  return error('Delivery could not be confirmed. Please try again later.', 502)
}
