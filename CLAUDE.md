# 한국장례상조 웹사이트 (korea-funeral-service)

후불제 장례 서비스 홍보·상담 사이트. 사용자는 비개발자(서유라)이며, 한국어로 짧고 쉽게 설명해 주세요.
변경 후에는 무엇을 바꿨는지, 배포 후 어디서 확인하면 되는지 간단히 알려 주세요.

## 기본 정보
- 사이트 이름 **한국장례상조** (예전 이름 "한국의전서비스"는 쓰지 않음), 도메인 https://kuijeon.com
- 대표번호 1670-1024, 지역 표기는 **창원**만 사용 (본사: 경상남도 창원시 의창구 의창대로211번길 2, 2층 202호 / 서울지부)
- 카카오톡 채널 채팅: https://pf.kakao.com/_IXHWX/chat
- 로고: `public/images/brand/logo-v2.svg`, 공유 이미지(OG): `public/images/og-image.jpg` (고정 파일)

## 기술 스택과 배포
- Next.js 14 (App Router) + TypeScript + Tailwind, Supabase(DB·어드민 로그인), Resend(상담 알림 메일)
- GitHub `main`에 올리면 Vercel이 자동 배포 (Hobby 플랜, 환경변수는 Vercel Production에 설정)
- 환경변수: `RESEND_API_KEY`, `NOTIFY_EMAIL`, Supabase 관련 키. 키 값은 채팅·코드에 절대 적지 않음
- 이 폴더에서 `npm install` 후 `npm run dev` 로 확인, `npx tsc --noEmit` 로 타입 확인

## 꼭 알아둘 구조
- 상품 가격·구성: `src/lib/products-data.ts` 한 곳 (메인 카드, 상품 페이지, 구조화 데이터가 모두 이 값을 사용)
- 사이트 설정(이름·전화·주소·푸터): Supabase `site_settings`(id=1) 값이 코드 기본값(`queries.ts`, `site-config.ts`)을 덮어씀. 코드에서는 `getSiteSettings()`가 예전 이름을 새 이름으로 치환함
- SEO: 페이지별 제목·설명·canonical은 `src/lib/seo.ts`, JSON-LD는 `src/lib/structured-data.ts`, 사이트맵/robots는 `src/app/sitemap.ts`, `robots.ts`
- FAQ 문구: `src/lib/faq-data.ts` (메인·/support/faq·구조화 데이터가 같이 사용)
- 고객후기: `SHOW_REVIEWS`(`site-config.ts`)가 false라 메인 섹션·메뉴·페이지·사이트맵에서 숨김. true로 바꾸면 복구
- 장례 정보 글: `content/guide/*.md` 파일 1개 = 글 1개 (형식·글쓰기 규칙은 `content/guide/README.md`). 외부 패키지 없이 `src/lib/frontmatter.ts`, `markdown.ts`로 변환. 목록(`/guide`)은 탭(전체+카테고리)·2컬럼 카드(모바일 1컬럼, `components/guide/GuideList.tsx`), 날짜만 표시('수정일' 문구 쓰지 않음). 새 글은 먼저 초안만 보여 주고 사용자가 "올려 줘"라고 하면 저장
- 추적 코드: 구글 태그 매니저 GTM-N2TPF534(GA4 G-H98JTTGKQ3) `src/components/layout/GoogleTag.tsx`, 네이버 분석 `NaverAnalytics.tsx`, 네이버 사이트 인증은 `app/layout.tsx`. 모두 공개 사이트에만 적용(/admin 제외). 전화·카톡 클릭(`phone_click`, `kakao_click`)과 상담 신청 성공(`generate_lead`) 이벤트가 있으니 건드리지 말 것
- 상담 신청: 모든 폼이 `createConsultation()`(`queries.ts`) → `/api/consultations` → Supabase 저장 + 이메일 알림

## 작업 규칙
- 요청받지 않은 디자인·문구 변경 금지. 새로 쓰는 문구에 '최고', '1위', '최저가', '추가비용 없음' 같은 표현 금지
- 이미 있는 이미지 파일 덮어쓰기보다 새 파일명 사용 (예: logo-v2.svg)
- 어드민 후기에는 이미지 업로드 없음 (DB `reviews`에 image_url 컬럼 없음)

## 남은 일 (사용자가 직접 해야 하는 것)
- Supabase 사이트 설정(`site_settings`)의 이름·회사명·주소를 새 값으로 수정 (코드에서 이름은 치환 중)
- 구글 서치콘솔 소유확인(TXT 레코드, 호스트 @) 후 코드를 받으면 `app/layout.tsx` verification.google 에 추가
- Resend 무료 플랜은 가입 메일로만 발송됨. 다른 사람에게 보내려면 도메인(kuijeon.com) 인증 필요
- Supabase Authentication URL 설정에 https://kuijeon.com 포함
- 장례 정보 예시 글(`after-death-checklist.md`)의 법·제도 내용은 전문가 확인 필요
