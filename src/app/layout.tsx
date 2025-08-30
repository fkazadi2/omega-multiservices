import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OMEGA MULTI SERVICES SARLU - Solutions Globales et Intégrées en RDC',
  description: 'Entreprise congolaise polyvalente basée à Kinshasa et Kolwezi. Services de tourisme, transport, commerce, événementiel, solutions numériques, immobilier, RH et plus encore. 99 ans d\'engagement pour votre réussite.',
  keywords: 'Omega Multi Services, RDC, Congo, Kinshasa, Kolwezi, services, tourisme, transport, commerce, événementiel, solutions numériques, immobilier, ressources humaines, entrepreneuriat',
  authors: [{ name: 'OMEGA MULTI SERVICES SARLU' }],
  creator: 'OMEGA MULTI SERVICES SARLU',
  publisher: 'OMEGA MULTI SERVICES SARLU',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://omega-multiservices.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'OMEGA MULTI SERVICES SARLU - Solutions Globales en RDC',
    description: 'Entreprise congolaise polyvalente offrant des solutions complètes à Kinshasa et Kolwezi. Votre partenaire de confiance depuis 99 ans.',
    url: 'https://omega-multiservices.com',
    siteName: 'OMEGA MULTI SERVICES',
    images: [
      {
        url: '/images/logo-omultiservices-01.png',
        width: 1200,
        height: 630,
        alt: 'OMEGA MULTI SERVICES SARLU',
      },
    ],
    locale: 'fr_CD',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OMEGA MULTI SERVICES SARLU - Solutions Globales en RDC',
    description: 'Entreprise congolaise polyvalente offrant des solutions complètes à Kinshasa et Kolwezi.',
    images: ['/images/logo-omultiservices-01.png'],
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0B4FA0" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="OMEGA MULTI SERVICES" />
        <link rel="apple-touch-icon" href="/images/logo-omultiservices-01.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
