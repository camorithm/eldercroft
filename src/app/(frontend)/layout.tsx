import type { Metadata } from 'next'
import Script from 'next/script'
import React from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getGlobals } from '@/lib/data'
import './styles.css'

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getGlobals()
  const favicon =
    settings.favicon && typeof settings.favicon === 'object' ? settings.favicon.url : null
  const siteName = settings.siteName || 'Eldercroft'
  return {
    metadataBase: process.env.NEXT_PUBLIC_SERVER_URL
      ? new URL(process.env.NEXT_PUBLIC_SERVER_URL)
      : undefined,
    title: { default: siteName, template: `%s – ${siteName}` },
    description: settings.defaultDescription || undefined,
    icons: favicon ? { icon: favicon, apple: favicon } : undefined,
    openGraph: { siteName, type: 'website', locale: 'en_GB' },
  }
}

export const viewport = { themeColor: '#00C49A' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { header, footer, settings } = await getGlobals()
  const gtmId = settings.analytics?.gtmId
  const gtagIds = settings.analytics?.gtagIds?.filter(Boolean) ?? []

  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400..700&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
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
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header header={header} siteName={settings.siteName || 'Eldercroft'} />
        <main id="main">{children}</main>
        <Footer footer={footer} />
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
