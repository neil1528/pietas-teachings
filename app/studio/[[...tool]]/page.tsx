import Link from 'next/link'
import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'
import { projectId } from '@/lib/sanity'
export { metadata, viewport } from 'next-sanity/studio'
export default function Studio() {
  if (!projectId)
    return (
      <main
        style={{
          maxWidth: 580,
          margin: '12vh auto',
          padding: 32,
          fontFamily: 'system-ui',
          lineHeight: 1.65,
          color: '#193d2f',
        }}
      >
        <h1>PIETAS Teachings Studio</h1>
        <p>
          Sanity setup is pending. The published site is still available. Please ask the website
          administrator to connect the ministry’s Sanity project.
        </p>
        <Link href="/">Return to PIETAS Teachings</Link>
      </main>
    )
  return <NextStudio config={config} />
}
