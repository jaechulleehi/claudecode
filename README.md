# AI 도구 가이드 🤖

다양한 AI 도구를 검색하고, 비교하고, 가이드를 받을 수 있는 현대적인 웹 애플리케이션입니다.

## 주요 기능 ✨

- **강력한 검색**: 이름, 설명, 태그로 AI 도구 검색
- **카테고리 필터링**: 10개 이상의 카테고리로 분류된 AI 도구
- **가격 필터**: Free, Freemium, Paid 옵션으로 필터링
- **상세 정보**: 각 AI 도구의 기능, 활용 사례, 태그 등 상세 정보 제공
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원
- **다크 모드**: 자동 다크 모드 지원

## 기술 스택 🛠️

- **프레임워크**: Next.js 14 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **배포**: Vercel (권장)

## 시작하기 🚀

### 필수 요구사항

- Node.js 18.17 이상
- npm 또는 yarn

### 설치

1. 저장소 클론
```bash
git clone <repository-url>
cd claudecode
```

2. 의존성 설치
```bash
npm install
# 또는
yarn install
```

3. 개발 서버 실행
```bash
npm run dev
# 또는
yarn dev
```

4. 브라우저에서 열기
```
http://localhost:3000
```

## 프로젝트 구조 📁

```
claudecode/
├── app/                    # Next.js App Router
│   ├── globals.css        # 전역 스타일
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 메인 페이지
│   └── tools/             # AI 도구 상세 페이지
│       └── [id]/
│           └── page.tsx
├── components/            # React 컴포넌트
│   ├── Header.tsx        # 헤더 컴포넌트
│   ├── SearchBar.tsx     # 검색 바
│   ├── FilterSection.tsx # 필터 섹션
│   └── ToolCard.tsx      # 도구 카드
├── data/                 # 데이터 파일
│   └── ai-tools.ts       # AI 도구 데이터
├── public/               # 정적 파일
└── README.md            # 이 파일
```

## 포함된 AI 도구 카테고리 📚

- LLM & 챗봇 (ChatGPT, Claude)
- 이미지 생성 (Midjourney, DALL-E)
- 비디오 생성 (Runway)
- 음성 & 오디오 (ElevenLabs)
- 코딩 도우미 (GitHub Copilot)
- 글쓰기 & 콘텐츠 (Jasper, Grammarly)
- 데이터 분석 (Tableau AI)
- 디자인 & 크리에이티브 (Canva AI)
- 생산성 도구 (Notion AI)

## AI 도구 추가하기 ➕

새로운 AI 도구를 추가하려면 `data/ai-tools.ts` 파일을 수정하세요:

```typescript
{
  id: 'unique-id',
  name: '도구 이름',
  description: '도구 설명',
  category: '카테고리',
  pricing: 'Free' | 'Freemium' | 'Paid',
  url: 'https://example.com',
  features: ['기능1', '기능2'],
  useCases: ['활용 사례1', '활용 사례2'],
  tags: ['태그1', '태그2'],
}
```

## 빌드 및 배포 🏗️

### 프로덕션 빌드

```bash
npm run build
npm start
```

### Vercel 배포

1. [Vercel](https://vercel.com)에 가입
2. 저장소를 Vercel에 연결
3. 자동으로 배포됩니다!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 커스터마이징 🎨

### 색상 테마 변경

`tailwind.config.ts` 파일에서 색상을 변경할 수 있습니다:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // 원하는 색상으로 변경
      },
    },
  },
}
```

### 카테고리 추가

`data/ai-tools.ts`의 `categories` 배열에 새 카테고리를 추가하세요.

## 기여하기 🤝

기여는 언제나 환영합니다! Pull Request를 보내주세요.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 라이선스 📄

이 프로젝트는 MIT 라이선스로 제공됩니다.

## 문의 💬

질문이나 제안사항이 있으시면 이슈를 생성해주세요!

---

Made with ❤️ for AI enthusiasts
