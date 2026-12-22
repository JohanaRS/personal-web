import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Fraunces, Newsreader, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: '--font-fraunces',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: '--font-newsreader',
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Johana Ríos | La claridad empieza con una pausa',
  description: 'Pausas estratégicas para mirar con consciencia cómo estás, qué necesitás y qué querés. Coaching personal y ejecutivo, consultoría y talleres con Johana Ríos.',
  keywords: ['coaching', 'liderazgo', 'mejora continua', 'desarrollo personal', 'coaching organizacional', 'neurociencia', 'comunicación efectiva'],
  authors: [{ name: 'Johana Ríos' }],
  metadataBase: new URL('https://www.joharios.com'),
  icons: {
    icon: [
      { url: '/brand/favicon-32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/brand/favicon-dark-32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      { url: '/brand/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/brand/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/brand/favicon-32.png',
    apple: { url: '/brand/apple-touch-icon.png', sizes: '180x180' },
  },
  openGraph: {
    title: 'Johana Ríos | La claridad empieza con una pausa',
    description: 'Coaching personal y ejecutivo, consultoría y talleres para personas, líderes y equipos.',
    type: 'website',
    url: 'https://www.joharios.com',
    siteName: 'Johana Ríos',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Johana Ríos | La claridad empieza con una pausa',
    description: 'Coaching personal y ejecutivo, consultoría y talleres para personas, líderes y equipos.',
  },
  generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#f5f1e8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth bg-background">
      <body className={`${inter.variable} ${fraunces.variable} ${newsreader.variable} ${manrope.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
