import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
}

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">プライバシーポリシー</h1>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6 text-sm leading-relaxed text-[#111111]">
        <section>
          <h2 className="text-lg font-bold mb-2">広告について</h2>
          <p>
            当サイトでは、第三者配信の広告サービス（Amazonアソシエイト、楽天アフィリエイト、バリューコマース、A8.net等）を利用しています。
            広告配信事業者は、ユーザーの興味に応じた広告を表示するために、Cookie（クッキー）を使用することがあります。
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold mb-2">アクセス解析について</h2>
          <p>
            当サイトでは、Googleアナリティクスを利用してアクセス情報を収集しています。
            この際、個人を特定する情報は含まれません。
            データ収集のためにCookieが使用されますが、ブラウザの設定でCookieを無効にすることで収集を拒否できます。
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold mb-2">免責事項</h2>
          <p>
            当サイトの情報は正確性を心がけていますが、内容の正確性や安全性を保証するものではありません。
            リンク先の外部サイトでのお取引については、各サービスの規約に基づきます。
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold mb-2">お問い合わせ</h2>
          <p>当サイトに関するお問い合わせは、サイト運営者までご連絡ください。</p>
        </section>
      </div>
    </div>
  )
}
