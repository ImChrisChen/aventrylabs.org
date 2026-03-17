import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aventry Labs',
  description: '将创意转化为优雅、高性能的解决方案，助力企业蓬勃发展。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
