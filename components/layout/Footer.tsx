import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#003087] text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <p className="text-lg font-bold">FightHub.jp</p>
            <p className="text-sm text-gray-300 mt-1">格闘技イベント情報・チケット・PPV配信ガイド</p>
          </div>
          <nav className="flex gap-6 text-sm">
            <Link href="/events" className="hover:text-gray-300">イベント</Link>
            <Link href="/fighters" className="hover:text-gray-300">選手</Link>
            <Link href="/privacy" className="hover:text-gray-300">プライバシーポリシー</Link>
          </nav>
        </div>
        <div className="border-t border-blue-800 mt-6 pt-4 text-xs text-gray-400">
          <p>本サイトはアフィリエイト広告を含みます。リンクをクリックすると外部サービスに移動します。</p>
          <p className="mt-2">&copy; {new Date().getFullYear()} FightHub.jp All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
