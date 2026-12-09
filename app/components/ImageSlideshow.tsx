'use client'

import { useState } from 'react'
import Image from 'next/image'

interface ImageSlideshowProps {
  images: string[]
  title: string
}

export default function ImageSlideshow({ images, title }: ImageSlideshowProps) {
  const [index, setIndex] = useState(0)
  if (images.length === 0) return null

  const go = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length)

  return (
    <div
      className="card relative overflow-hidden"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
    >
      <div className="relative aspect-[16/10] bg-bg">
        <Image
          src={images[index]}
          alt={`${title} screenshot ${index + 1} of ${images.length}`}
          fill
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-contain"
          priority={index === 0}
        />
      </div>

      {images.length > 1 && (
        <div className="flex items-center justify-between border-t border-line px-3 py-2">
          <button onClick={() => go(-1)} className="btn px-2 py-1 text-muted hover:text-fg" aria-label="Previous image">
            ←
          </button>
          <div className="flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-5 bg-accent' : 'w-1.5 bg-line hover:bg-muted'
                }`}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
          <button onClick={() => go(1)} className="btn px-2 py-1 text-muted hover:text-fg" aria-label="Next image">
            →
          </button>
        </div>
      )}
    </div>
  )
}
