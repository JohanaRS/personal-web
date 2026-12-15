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
  title: 'Johana Ríos | Liderar, comunicar y mejorar sin romperte en el intento',
  description: 'Acompaño procesos de cambio personal, profesional y organizacional. Liderazgo consciente, coaching basado en neurociencia, comunicación efectiva y cultura de calidad.',
  keywords: ['coaching', 'liderazgo', 'mejora continua', 'desarrollo personal', 'coaching organizacional', 'neurociencia', 'comunicación efectiva'],
  authors: [{ name: 'Johana Ríos' }],
  metadataBase: new URL('https://johanarios.com'),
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
    title: 'Johana Ríos | Coaching, Liderazgo y Mejora Continua',
    description: 'Acompaño procesos de cambio personal, profesional y organizacional desde un enfoque humano e integral.',
    type: 'website',
    url: 'https://johanarios.com',
    siteName: 'Johana Ríos',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Johana Ríos | Coaching, Liderazgo y Mejora Continua',
    description: 'Acompaño procesos de cambio personal, profesional y organizacional desde un enfoque humano e integral.',
  },
  generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#6b7b4c',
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
