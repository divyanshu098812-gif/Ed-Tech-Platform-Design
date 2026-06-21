import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { EnrollProvider } from '@/lib/enroll-context'
import { EnrollModal } from '@/components/enroll-modal'
import { CounsellingPopup } from '@/components/counselling-popup'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Core Networking Classes — Master Networking & Get Industry Ready',
  description:
    'Premium networking & cybersecurity training. CCNA, CCNP, Security and Cloud courses with hands-on labs, industry mentors and job assistance.',
  generator: 'v0.app',
  keywords: [
    'CCNA',
    'CCNP',
    'networking course',
    'cybersecurity training',
    'cloud engineer',
    'CCIE',
  ],
}

export const viewport: Viewport = {
  themeColor: '#0b1220',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <EnrollProvider>
            {children}
            <EnrollModal />
            <CounsellingPopup />
          </EnrollProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
