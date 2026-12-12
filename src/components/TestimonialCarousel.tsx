'use client'

import { useEffect, useRef, useState } from 'react'

type Item = { quote: string; author: string }

/** Scroll-snap carousel: 3 per view on desktop, 1 on mobile, with dot navigation. */
export function TestimonialCarousel({ items }: { items: Item[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [pages, setPages] = useState(1)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () => {
      const slide = el.firstElementChild as HTMLElement | null
      const slideWidth = slide?.offsetWidth || el.clientWidth
      const perView = Math.max(1, Math.round(el.clientWidth / slideWidth))
      setPages(Math.max(1, items.length - perView + 1))
      setActive(Math.round(el.scrollLeft / slideWidth))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [items.length])

  const goTo = (i: number) => {
    const el = track.current
    const slide = el?.children[i] as HTMLElement | undefined
    if (el && slide) el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      <div className="carousel__track" ref={track}>
        {items.map((item, i) => (
          <figure className="testimonial" key={i} role="group" aria-roledescription="slide">
            <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
            {item.author && (
              <figcaption>
                <span className="testimonial__avatar" aria-hidden="true">
                  {item.author.charAt(0)}
                </span>
                {item.author}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      {pages > 1 && (
        <div className="carousel__dots">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
