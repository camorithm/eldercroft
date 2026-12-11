import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'

export function RichText({
  data,
  className,
}: {
  data?: SerializedEditorState | Record<string, unknown> | null
  className?: string
}) {
  if (!data) return null
  return (
    <LexicalRichText
      data={data as SerializedEditorState}
      className={['rich-text', className].filter(Boolean).join(' ')}
    />
  )
}
