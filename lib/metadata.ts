import type { Metadata } from 'next'
import type { PhotoData } from './model'
export function meta(title: string, description: string, path: string, picture: PhotoData): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title + ' | PIETAS Teachings',
      description,
      siteName: 'PIETAS Teachings',
      url: path,
      type: 'website',
      images: [{ url: picture.src, alt: [picture.alt, picture.credit].filter(Boolean).join(' · ') }],
    },
  }
}
