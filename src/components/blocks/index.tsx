import type { Page, SiteSetting } from '@/payload-types'
import { Accent, telHref } from '@/lib/text'
import { Button } from '../Button'
import { ContactForm } from '../ContactForm'
import { FAQList } from '../FAQList'
import { Icon } from '../Icon'
import { Media } from '../Media'
import { RichText } from '../RichText'
import { TestimonialCarousel } from '../TestimonialCarousel'

type Block = NonNullable<Page['layout']>[number]
type BlockOf<T extends Block['blockType']> = Extract<Block, { blockType: T }>
type Business = SiteSetting['business']
type Card = { id?: string | null; icon?: string | null; title: string; description?: string | null }

const isMedia = (m: unknown): m is Exclude<NonNullable<BlockOf<'hero'>['image']>, number> =>
  Boolean(m && typeof m === 'object')

function Eyebrow({ text, light }: { text?: string | null; light?: boolean }) {
  if (!text) return null
  return <p className={`eyebrow${light ? ' eyebrow--light' : ''}`}>{text}</p>
}

function Cards({
  cards,
  variant = 'light',
}: {
  cards?: Card[] | null
  variant?: 'light' | 'dark'
}) {
  if (!cards?.length) return null
  return (
    <div className={`cards cards--${variant}`}>
      {cards.map((card, i) => (
        <article className="card" key={card.id ?? i}>
          <div className="card__top">
            <span className="card__icon">
              <Icon name={card.icon} />
            </span>
            <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
          </div>
          <h3 className="card__title">{card.title}</h3>
          {card.description && <p className="card__text">{card.description}</p>}
        </article>
      ))}
    </div>
  )
}

function Hero({ block, first }: { block: BlockOf<'hero'>; first: boolean }) {
  const Heading = first ? 'h1' : 'h2'
  if (!isMedia(block.image)) {
    // Compact banner for inner pages
    return (
      <section className="page-hero">
        <div className="container page-hero__inner">
          <Eyebrow text={block.eyebrow} />
          <Heading className="page-hero__title">
            <Accent text={block.heading} />
          </Heading>
          {block.text && <p className="page-hero__text">{block.text}</p>}
          {(block.button?.label || block.secondaryButton?.label) && (
            <div className="btn-row btn-row--center">
              <Button link={block.button} />
              <Button link={block.secondaryButton} variant="outline" />
            </div>
          )}
        </div>
      </section>
    )
  }
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <Eyebrow text={block.eyebrow} />
          <Heading className="hero__title">
            <Accent text={block.heading} />
          </Heading>
          {block.text && <p className="hero__text">{block.text}</p>}
          <div className="btn-row">
            <Button link={block.button} />
            <Button link={block.secondaryButton} variant="outline" />
          </div>
          {block.highlights && block.highlights.length > 0 && (
            <ul className="hero__highlights">
              {block.highlights.map((h, i) => (
                <li key={h.id ?? i}>
                  <Icon name="check" />
                  {h.text}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="hero__visual">
          <div className="hero__frame">
            <Media resource={block.image} size="hero" priority={first} />
          </div>
          <div className="hero__ornament" aria-hidden="true" />
          {block.quote?.text && (
            <figure className="hero__quote">
              <Icon name="quote" className="hero__quote-mark" />
              <blockquote>{block.quote.text}</blockquote>
              {block.quote.author && <figcaption>{block.quote.author}</figcaption>}
            </figure>
          )}
        </div>
      </div>
    </section>
  )
}

function Intro({ block }: { block: BlockOf<'intro'> }) {
  return (
    <section className="section intro">
      <div className="container">
        {block.heading && (
          <div className="intro__head">
            <span className="intro__rule" />
            <h2>
              <Accent text={block.heading} />
            </h2>
            <span className="intro__rule" />
          </div>
        )}
        {block.content && (
          <div className="intro__content">
            <RichText data={block.content} />
          </div>
        )}
        <Cards cards={block.cards} />
      </div>
    </section>
  )
}

function MediaContent({ block }: { block: BlockOf<'mediaContent'> }) {
  const hasImage = isMedia(block.image)
  const classes = ['container', 'split']
  if (!hasImage) classes.push('split--no-media')
  else if (block.imagePosition === 'left') classes.push('split--image-left')
  return (
    <section className="section">
      <div className={classes.join(' ')}>
        <div className="split__text">
          <Eyebrow text={block.eyebrow} />
          <h2>
            <Accent text={block.heading} />
          </h2>
          <RichText data={block.content} className="lead-text" />
          {block.points && block.points.length > 0 && (
            <ul className="checklist">
              {block.points.map((p, i) => (
                <li key={p.id ?? i}>
                  <Icon name="check" />
                  {p.text}
                </li>
              ))}
            </ul>
          )}
          <Button link={block.button} variant="text" arrow />
        </div>
        {hasImage && (
          <div className="split__media">
            <div className="framed">
              <Media resource={block.image} size="card" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function Services({ block }: { block: BlockOf<'services'> }) {
  return (
    <section className="section section--forest">
      <div className="container">
        <div className="section__head">
          <Eyebrow text="Our services" light />
          <h2>
            <Accent text={block.heading} />
          </h2>
          {block.text && <p>{block.text}</p>}
        </div>
        <Cards cards={block.cards} variant="dark" />
      </div>
    </section>
  )
}

function Testimonials({ block }: { block: BlockOf<'testimonials'> }) {
  if (!block.items?.length) return null
  return (
    <section className="section section--sand">
      <div className="container">
        <div className="section__head">
          <Eyebrow text="Kind words" />
          {block.heading && (
            <h2>
              <Accent text={block.heading} />
            </h2>
          )}
        </div>
        <TestimonialCarousel
          items={block.items.map((t) => ({ quote: t.quote, author: t.author ?? '' }))}
        />
      </div>
    </section>
  )
}

function Contact({ block, business }: { block: BlockOf<'contact'>; business: Business }) {
  const phone = block.phone || business?.phone
  const address = [business?.streetAddress, business?.locality, business?.postcode]
    .filter(Boolean)
    .join(', ')
  return (
    <section className="section" id="contact">
      <div className="container contact">
        <div className="contact__info">
          <Eyebrow text="Get in touch" />
          {block.heading && (
            <h2>
              <Accent text={block.heading} />
            </h2>
          )}
          <RichText data={block.content} className="lead-text" />
          <ul className="contact__list">
            {phone && (
              <li>
                <span className="contact__icon">
                  <Icon name="phone" />
                </span>
                <span>
                  <small>Call us</small>
                  <a href={telHref(phone)}>{phone}</a>
                </span>
              </li>
            )}
            {business?.email && (
              <li>
                <span className="contact__icon">
                  <Icon name="mail" />
                </span>
                <span>
                  <small>Email</small>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </span>
              </li>
            )}
            {address && (
              <li>
                <span className="contact__icon">
                  <Icon name="location" />
                </span>
                <span>
                  <small>Visit</small>
                  {address}
                </span>
              </li>
            )}
          </ul>
        </div>
        <div className="contact__form">
          <h3>Send us a message</h3>
          <p className="contact__form-note">We strive to reply to every enquiry the same day.</p>
          <ContactForm
            submitLabel={block.submitLabel || 'Send message'}
            successMessage={block.successMessage || 'Thank you — we will be in touch shortly.'}
          />
        </div>
      </div>
    </section>
  )
}

function Quote({ block }: { block: BlockOf<'quote'> }) {
  const hasImage = isMedia(block.image)
  return (
    <section className="section section--ivory-deep">
      <div className={`container manager${hasImage ? '' : ' manager--no-media'}`}>
        {hasImage && (
          <div className="manager__media">
            <div className="framed framed--arch">
              <Media resource={block.image} size="card" />
            </div>
          </div>
        )}
        <div className="manager__body">
          <Eyebrow text={block.heading} />
          <blockquote className="manager__quote">
            {block.quote.split(/\n\s*\n/).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </blockquote>
          {block.author && (
            <p className="manager__author">
              <strong>{block.author}</strong>
              {block.role && <span>{block.role}</span>}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

function CTA({ block, business }: { block: BlockOf<'cta'>; business: Business }) {
  const phone = block.showPhone ? business?.phone : null
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta">
          <div className="cta__copy">
            <h2>
              <Accent text={block.heading} />
            </h2>
            {block.text && <p>{block.text}</p>}
          </div>
          <div className="cta__actions">
            <Button link={block.button} variant="light" />
            {phone && (
              <a href={telHref(phone)} className="cta__phone">
                <Icon name="phone" />
                {phone}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ({ block }: { block: BlockOf<'faq'> }) {
  if (!block.items?.length) return null
  return (
    <section className="section">
      <div className="container faq-layout">
        <div className="faq-layout__head">
          <Eyebrow text="Questions" />
          <h2>
            <Accent text={block.heading || 'Frequently asked questions'} />
          </h2>
          <p>Can&apos;t find what you&apos;re looking for? Our team is always happy to talk.</p>
        </div>
        <FAQList
          items={block.items.map((item) => ({
            id: item.id ?? item.question,
            question: item.question,
            answer: <RichText data={item.answer} />,
          }))}
        />
      </div>
    </section>
  )
}

function Content({ block }: { block: BlockOf<'content'> }) {
  return (
    <section className="section">
      <div className="container container--narrow">
        <RichText data={block.content} className="prose" />
      </div>
    </section>
  )
}

export function Blocks({ blocks, business }: { blocks?: Page['layout']; business: Business }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, i) => {
        const key = block.id ?? i
        switch (block.blockType) {
          case 'hero':
            return <Hero key={key} block={block} first={i === 0} />
          case 'intro':
            return <Intro key={key} block={block} />
          case 'mediaContent':
            return <MediaContent key={key} block={block} />
          case 'services':
            return <Services key={key} block={block} />
          case 'testimonials':
            return <Testimonials key={key} block={block} />
          case 'contact':
            return <Contact key={key} block={block} business={business} />
          case 'quote':
            return <Quote key={key} block={block} />
          case 'cta':
            return <CTA key={key} block={block} business={business} />
          case 'faq':
            return <FAQ key={key} block={block} />
          case 'content':
            return <Content key={key} block={block} />
          default:
            return null
        }
      })}
    </>
  )
}
