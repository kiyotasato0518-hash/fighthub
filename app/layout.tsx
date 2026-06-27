import type { Metadata } from 'next'
import { Noto_Sans_JP } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto-sans-jp',
})

export const metadata: Metadata = {
  title: {
    default: '格闘技イベント情報・チケット購入【FightHub】',
    template: '%s | FightHub',
  },
  description: 'RIZIN・K-1・UFCなど格闘技イベントの対戦カード、チケット購入、PPV配信情報を一覧で。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full`}>
      <body className="font-[family-name:var(--font-noto-sans-jp)] min-h-full flex flex-col bg-[#F0F2F5] text-[#111111] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
