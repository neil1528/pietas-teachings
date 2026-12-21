import { Ready } from './ready'
import '../globals.css'
export const metadata = { title: 'Draft preview', robots: { index: false, follow: false } }
export default function PreviewFrame() {
  return <Ready />
}
