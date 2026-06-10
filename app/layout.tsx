import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SiteContentProvider } from '@/lib/content-context'
import { readContent } from '@/lib/content-store'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
}

export const metadata: Metadata = {
  title: 'Контракт на СВО в 2026',
  description: 'Подпиши контракт с Министерством обороны и заработай до 7 000 000 руб. за год службы.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Read live content on the server so the first HTML response already contains
  // the real hero text/image — eliminates the client fetch round-trip that was
  // delaying LCP. Falls back to defaults if Blob is unavailable.
  const initialContent = await readContent()

  return (
    <html lang="ru" className="bg-background">
      <head>
        {/* Preload the LCP hero image at high priority so the browser starts
            fetching it immediately, before CSS/JS parsing reveals the
            background-image. Greatly improves Largest Contentful Paint. */}
        <link
          rel="preload"
          as="image"
          href={initialContent.hero?.heroImage ?? '/soldier.jpg'}
          fetchPriority="high"
        />
      </head>
      <body className="font-sans antialiased">
        <SiteContentProvider initialContent={initialContent}>
          {children}
        </SiteContentProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
