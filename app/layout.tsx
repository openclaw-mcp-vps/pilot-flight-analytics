import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PilotAnalytics — Advanced Flight Data Analytics for Pilots',
  description: 'Detailed flight performance analytics, route optimization, and career progression tracking for commercial pilots and flight schools.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f8e83833-9fd9-4e89-abbf-6d48e93b38b2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
