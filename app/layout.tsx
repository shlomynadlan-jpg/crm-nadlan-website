import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nadlannow.co.il'),
  title: { default: 'שלומי לימור', template: '%s | שלומי לימור' },
  description: 'נדל"ן מסחרי ומגורים — מוצאים לך את הנכס המושלם',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}
