import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI 도구 가이드 - 최고의 AI 도구를 찾아보세요',
  description: '다양한 AI 도구를 검색하고, 비교하고, 가이드를 받아보세요. LLM, 이미지 생성, 비디오, 코딩 도우미 등 모든 AI 도구를 한 곳에서!',
  keywords: 'AI 도구, AI tools, ChatGPT, Claude, Midjourney, AI 가이드, 인공지능',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
