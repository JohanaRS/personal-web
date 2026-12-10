import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Fraunces } from 'next/font/google'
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

export const metadata: Metadata = {
  title: 'Johana Ríos | Liderar, comunicar y mejorar sin romperte en el intento',
  description: 'Acompaño procesos de cambio personal, profesional y organizacional. Liderazgo consciente, coaching basado en neurociencia, comunicación efectiva y cultura de calidad.',
  keywords: ['coaching', 'liderazgo', 'mejora continua', 'desarrollo personal', 'coaching organizacional', 'neurociencia', 'comunicación efectiva'],
  authors: [{ name: 'Johana Ríos' }],
  metadataBase: new URL('https://johanarios.com'),
  icons: {
    icon: '/images/logo-isotipo.png',
    shortcut: '/images/logo-isotipo.png',
    apple: '/images/logo-isotipo.png',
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
      <body className={`${inter.variable} ${fraunces.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
