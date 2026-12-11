import type { Page } from '@/payload-types'
import { Button } from '../Button'
import { ContactForm } from '../ContactForm'
import { FAQList } from '../FAQList'
import { Icon } from '../Icon'
import { Media } from '../Media'
import { RichText } from '../RichText'
import { TestimonialCarousel } from '../TestimonialCarousel'

type Block = NonNullable<Page['layout']>[number]
type BlockOf<T extends Block['blockType']> = Extract<Block, { blockType: T }>

type Card = { id?: string | null; icon?: string | null; title: string; description?: string | null }

function Cards({ cards }: { cards?: Card[] | null }) {
  if (!cards?.length) return null
  return (
    <div className="cards">
      {cards.map((card, i) => (
        <div className="card" key={card.id ?? i}>
          <span className="card__icon">
            <Icon name={card.icon} />
          </span>
          <h3 className="card__title">{card.title}</h3>
          {card.description && <p className="card__text">{card.description}</p>}
        </div>
      ))}
    </div>
  )
}

function Hero({ block, first }: { block: BlockOf<'hero'>; first: boolean }) {
  const bg = block.backgroundImage
  const Heading = first ? 'h1' : 'h2'
  return (
    <section className={`hero${bg && typeof bg === 'object' ? ' hero--image' : ''}`}>
      {bg && typeof bg === 'object' && (
        <div className="hero__bg">
          <Media resource={bg} size="hero" priority={first} />
        </div>
      )}
      <div className="container hero__inner">
        <Heading className="hero__title">{block.heading}</Heading>
        {block.text && <p className="hero__text">{block.text}</p>}
        <Button link={block.button} variant="light" />
      </div>
    </section>
  )
}

function Intro({ block }: { block: BlockOf<'intro'> }) {
  return (
    <section className="section">
      <div className="container">
        {block.heading && (
          <div className="divider-heading">
            <span />
            <h2>{block.heading}</h2>
            <span />
          </div>
        )}
        {block.content && (
          <div className="intro__content">
            <RichText data={block.content} />
          </div>
        )}
        {block.content && block.cards?.length ? <hr className="rule" /> : null}
        <Cards cards={block.cards} />
      </div>
    </section>
  )
}

function MediaContent({ block }: { block: BlockOf<'mediaContent'> }) {
  const hasImage = Boolean(block.image && typeof block.image === 'object')
  const classes = ['container', 'split']
  if (!hasImage) classes.push('split--no-media')
  else if (block.imagePosition === 'left') classes.push('split--image-left')
  return (
    <section className="section">
      <div className={classes.join(' ')}>
        <div className="split__text">
          {block.eyebrow && (
            <p className="eyebrow">
              <span className="eyebrow__mark" />
              {block.eyebrow}
            </p>
          )}
          <h2>{block.heading}</h2>
          <RichText data={block.content} />
          <Button link={block.button} arrow />
        </div>
        {hasImage && (
          <div className="split__media">
            <Media resource={block.image} size="card" />
          </div>
        )}
      </div>
    </section>
  )
}

function Services({ block }: { block: BlockOf<'services'> }) {
  return (
    <section className="section section--tint">
      <div className="container">
        <div className="section__head">
          <h2>{block.heading}</h2>
          {block.text && <p>{block.text}</p>}
        </div>
        <Cards cards={block.cards} />
      </div>
    </section>
  )
}

function Testimonials({ block }: { block: BlockOf<'testimonials'> }) {
  if (!block.items?.length) return null
  return (
    <section className="section section--dark">
      <div className="container">
        {block.heading && <h2 className="section__title">{block.heading}</h2>}
        <TestimonialCarousel
          items={block.items.map((t) => ({ quote: t.quote, author: t.author ?? '' }))}
        />
      </div>
    </section>
  )
}

function Contact({ block }: { block: BlockOf<'contact'> }) {
  return (
    <section className="section section--tint" id="contact">
      <div className="container split split--top">
        <div className="split__text">
          {block.heading && <h2>{block.heading}</h2>}
          <RichText data={block.content} />
          {block.phone && (
            <p className="contact-phone">
              Call us:{' '}
              <a href={`tel:${block.phone.replace(/\s+/g, '')}`}>
                <strong>{block.phone}</strong>
              </a>
            </p>
          )}
        </div>
        <div className="panel">
          <ContactForm
            submitLabel={block.submitLabel || 'Send'}
            successMessage={block.successMessage || 'Thank you — we will be in touch shortly.'}
          />
        </div>
      </div>
    </section>
  )
}

function Quote({ block }: { block: BlockOf<'quote'> }) {
  return (
    <section className="section">
      <div className="container container--narrow">
        <div className="panel quote">
          {block.heading && <h2>{block.heading}</h2>}
          <blockquote>
            {block.quote.split(/\n\s*\n/).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {block.author && <cite>{block.author}</cite>}
          </blockquote>
        </div>
      </div>
    </section>
  )
}

function FAQ({ block }: { block: BlockOf<'faq'> }) {
  if (!block.items?.length) return null
  return (
    <section className="section">
      <div className="container container--narrow">
        {block.heading && <h2 className="section__title">{block.heading}</h2>}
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

export function Blocks({ blocks }: { blocks?: Page['layout'] }) {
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
            return <Contact key={key} block={block} />
          case 'quote':
            return <Quote key={key} block={block} />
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
