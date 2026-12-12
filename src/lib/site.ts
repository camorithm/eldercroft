export const SITE_URL = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://eldercroft.co.uk').replace(
  /\/$/,
  '',
)

export const absoluteUrl = (path = '/') =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`

export const pagePath = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

/** URL for the generated branded social-share image. */
export const ogImageUrl = (title: string, subtitle?: string) => {
  const params = new URLSearchParams({ title })
  if (subtitle) params.set('subtitle', subtitle)
  return `/og?${params.toString()}`
}
