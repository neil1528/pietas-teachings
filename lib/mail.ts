import 'server-only'
import { z } from 'zod'
export function mailSettings() {
  const settings = z
    .object({ from: z.email(), to: z.email(), key: z.string().trim().min(1) })
    .safeParse({
      from: process.env.INQUIRY_FROM,
      to: process.env.INQUIRY_TO,
      key: process.env.RESEND_API_KEY,
    })
  return settings.data
}
