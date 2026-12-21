import React from "react"
import type { Metadata } from 'next'
import { DM_Sans, Inter_Tight } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SITE_URL } from '@/lib/site-config'
import './globals.css'

const _dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const _interTight = Inter_Tight({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"] });

const title = 'Proyecto 18 | Cuando la audiencia se convierte en dueña del contenido'
const description = 'Proyecto 18 transforma oyentes, lectores y espectadores en productores. Cada proyecto cultural se financia y se gobierna en comunidad, con los números a la vista.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Proyecto 18' },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: '/',
    siteName: 'Proyecto 18',
    title,
    description,
  },
  twitter: { card: 'summary', title, description },
  icons: {
    icon: '/images/favicon-bnco.png',
    apple: '/images/favicon-bnco.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
