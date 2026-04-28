import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'SAVLI Steel & Appliances | Premium Steel Utensils & Kitchen Appliances in Thane',
  description: 'Your trusted store for high-quality steel utensils, kitchen appliances, and home essentials in Thane West. Visit us at Naupada, Gokhale Road for affordable prices and excellent service.',
  keywords: 'steel utensils Thane, kitchen appliances Thane, home appliances Thane West, cookware Thane, pressure cooker Thane, mixer grinder Thane',
  openGraph: {
    title: 'SAVLI Steel & Appliances | Thane',
    description: 'Premium steel utensils and kitchen appliances at affordable prices',
    locale: 'en_IN',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
