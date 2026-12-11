/** Tiny builder for Payload Lexical rich text, used by the seed script. */
type Inline =
  string | { text: string; bold?: boolean } | { link: string; text: string; newTab?: boolean }

const textNode = (text: string, bold = false) => ({
  type: 'text',
  version: 1,
  text,
  format: bold ? 1 : 0,
  style: '',
  mode: 'normal',
  detail: 0,
})

const inline = (part: Inline) => {
  if (typeof part === 'string') return textNode(part)
  if ('link' in part)
    return {
      type: 'link',
      version: 3,
      fields: { linkType: 'custom', url: part.link, newTab: part.newTab ?? true },
      children: [textNode(part.text)],
      direction: 'ltr',
      format: '',
      indent: 0,
    }
  return textNode(part.text, part.bold)
}

export const paragraph = (...parts: Inline[]) => ({
  type: 'paragraph',
  version: 1,
  children: parts.map(inline),
  direction: 'ltr' as const,
  format: '' as const,
  indent: 0,
  textFormat: 0,
  textStyle: '',
})

export const richText = (...paragraphs: ReturnType<typeof paragraph>[]) => ({
  root: {
    type: 'root',
    version: 1,
    children: paragraphs,
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
  },
})

/** Plain paragraphs from strings. */
export const paras = (...texts: string[]) => richText(...texts.map((t) => paragraph(t)))
