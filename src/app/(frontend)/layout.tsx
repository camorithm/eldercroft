import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import Script from 'next/script'
import React from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { getGlobals, getPageBySlug } from '@/lib/data'
import { organizationSchema, websiteSchema } from '@/lib/schema'
import { SITE_URL } from '@/lib/site'
import './styles.css'

const serif = Fraunces({
  subsets: ['latin'],
  axes: ['SOFT', 'opsz'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getGlobals()
  const favicon =
    settings.favicon && typeof settings.favicon === 'object' ? settings.favicon.url : null
  const siteName = settings.siteName || 'Eldercroft'
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: siteName, template: `%s – ${siteName}` },
    description: settings.defaultDescription || undefined,
    applicationName: siteName,
    icons: favicon ? { icon: favicon, apple: favicon } : undefined,
    formatDetection: { telephone: true, address: true },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    verification: settings.analytics?.googleSiteVerification
      ? { google: settings.analytics.googleSiteVerification }
      : undefined,
  }
}

export const viewport: Viewport = { themeColor: '#14403a' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const globals = await getGlobals()
  const { header, footer, settings } = globals
  const home = await getPageBySlug('home')
  const gtmId = settings.analytics?.gtmId
  const gtagIds = settings.analytics?.gtagIds?.filter(Boolean) ?? []

  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        <JsonLd graph={[organizationSchema(globals, home), websiteSchema(settings)]} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header
          header={header}
          business={settings.business}
          siteName={settings.siteName || 'Eldercroft'}
        />
        <main id="main">{children}</main>
        <Footer footer={footer} nav={header.navItems} business={settings.business} />
        {gtmId && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
          </Script>
        )}
        {gtagIds.length > 0 && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagIds[0])}`}
              strategy="afterInteractive"
            />
            <Script id="gtag" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${gtagIds
                .map((id) => `gtag('config',${JSON.stringify(id)});`)
                .join('')}`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
