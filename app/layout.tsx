import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Caveat, Inter, Space_Grotesk } from 'next/font/google'

import { GlobalSearch } from '@/components/common/global-search'
import { SnowEffect } from '@/components/common/snow-effect'
import { SnowScene } from '@/components/common/snow-scene'
import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'
import { ScrollToTop } from '@/components/layout/scroll-to-top'
import { ThemePresetProvider } from '@/components/providers/theme-preset-provider'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { TooltipProvider } from '@/components/ui/tooltip'
import { schema, siteConfig } from '@/config/site'
import { DEFAULT_THEME, THEME_PRESET_STORAGE_KEY } from '@/data/theme-presets'
import { cn } from '@/lib/utils'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - ${siteConfig.role}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: `${siteConfig.bio} ${siteConfig.featuredPackage.name} — ${siteConfig.featuredPackage.description}`,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  verification: {
    google: 'nIviTjkP_9c6gaLSROd35qIe1sRv_7vMezqgeEbsjWg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} - ${siteConfig.role}`,
    description: siteConfig.bio,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} - ${siteConfig.role}`,
    description: siteConfig.bio,
    creator: '@LalitKakkar7',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const themePresetInitScript = `(function(){try{var k=${JSON.stringify(THEME_PRESET_STORAGE_KEY)};var d=${JSON.stringify(DEFAULT_THEME)};var s=localStorage.getItem(k)||d;var r=document.documentElement;if(s==='default'){r.removeAttribute('data-theme');}else{r.setAttribute('data-theme',s);}}catch(e){}})();`

  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME === 'default' ? undefined : DEFAULT_THEME}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themePresetInitScript }} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={siteConfig.name}
          href="/blog/feed.xml"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={cn(
          inter.variable,
          spaceGrotesk.variable,
          caveat.variable,
          'min-h-screen bg-background font-sans text-foreground antialiased'
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <ThemePresetProvider>
            <TooltipProvider>
              <SnowEffect />
              <GlobalSearch />
              <Navbar />
              {children}
              <Footer />
              <SnowScene />
              <Analytics />
              <SpeedInsights />
              <ScrollToTop />
            </TooltipProvider>
          </ThemePresetProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
