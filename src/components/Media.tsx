import type { Media as MediaType } from '@/payload-types'

type Props = {
  resource?: number | MediaType | null
  size?: 'card' | 'hero'
  className?: string
  priority?: boolean
}

export function Media({ resource, size, className, priority }: Props) {
  if (!resource || typeof resource === 'number' || !resource.url) return null
  const variant = size ? resource.sizes?.[size] : undefined
  // Payload prefixes uploads with serverURL; serve them from the current host so previews work too.
  const src = (variant?.url || resource.url).replace(/^https?:\/\/[^/]+(?=\/api\/media\/)/, '')
  const width = variant?.width || resource.width || undefined
  const height = variant?.height || resource.height || undefined
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={resource.alt || ''}
      width={width}
      height={height}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
