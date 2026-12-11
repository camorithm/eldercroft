import type { ReactNode } from 'react'

export function FAQList({
  items,
}: {
  items: { id: string; question: string; answer: ReactNode }[]
}) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.id} className="faq__item">
          <summary>{item.question}</summary>
          <div className="faq__answer">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}
