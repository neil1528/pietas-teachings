'use client'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowLeft, BookOpen, ImageIcon } from 'lucide-react'
import type { Content } from '@/lib/content'

export default function Hero({ home, values }: { home: Content['home']; values: string[] }) {
  const slides = home.slides
  const [i, set] = useState(0)
  const reduce = useReducedMotion()
  const slide = slides[i] ?? slides[0]
  return (
    <section
      className={'hero slide-' + i}
      aria-label="Ministry highlights"
      aria-roledescription="carousel"
    >
      <motion.div
        className="absolute inset-0"
        key={slide.photo.src + i}
        initial={i === 0 || reduce ? false : { opacity: 0.3 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Image
          src={slide.photo.src}
          fill
          fetchPriority={i === 0 ? 'high' : undefined}
          loading={i === 0 ? 'eager' : 'lazy'}
          alt={[slide.photo.alt, slide.photo.credit].filter(Boolean).join(' · ')}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="shade" />
      <div className="wrap relative">
        <div className="values">
          <span />
          {values.map((v, k) => (
            <span className="value" key={k}>
              {v}
            </span>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h1>
            {slide.first}
            <br />
            <em>{slide.second}</em>
          </h1>
          <p>{slide.intro}</p>
        </div>
        <div className="actions">
          <Link href={slide.button.path} className="btn gold">
            {slide.button.label} <ArrowRight size={19} />
          </Link>
          <Link href={home.secondary.path} className="btn outline-btn">
            <BookOpen size={20} /> {home.secondary.label}
          </Link>
        </div>
      </div>
      <div className="hero-bottom wrap">
        <div className="pager" style={{ visibility: slides.length < 2 ? 'hidden' : 'visible' }}>
          {slides.map((s, k) => (
            <button
              type="button"
              key={k}
              aria-pressed={i === k}
              aria-label={'Slide ' + (k + 1) + ': ' + s.first}
              onClick={() => set(k)}
            />
          ))}
        </div>
        <div className="flex items-center gap-3">
          {slide.photo.credit && (
            <small className="credit">
              <ImageIcon size={13} />
              {slide.photo.credit}
            </small>
          )}
          <button
            hidden={slides.length < 2}
            className="circle"
            aria-label="Previous slide"
            onClick={() => set((i + slides.length - 1) % slides.length)}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            hidden={slides.length < 2}
            className="circle"
            aria-label="Next slide"
            onClick={() => set((i + 1) % slides.length)}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
