import './globals.css'
import { More } from '@/components/shared'
export const metadata = { title: 'Page not found' }
export default function NotFound() {
  return (
    <div className="wrap section">
      <div className="label">404</div>
      <h1>Page not found</h1>
      <p className="mt-6">The link may have changed. Find a resource in the library or return home.</p>
      <div className="actions">
        <More href="/teachings">Teaching Library</More>
        <More href="/">Home</More>
      </div>
    </div>
  )
}
