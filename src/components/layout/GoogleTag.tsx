import Script from "next/script";

// 구글 태그 매니저(GTM) 컨테이너 ID
const GTM_ID = "GTM-N2TPF534";

/**
 * 구글 태그 매니저 스크립트. 공개 사이트 모든 페이지에 한 번 로드됩니다.
 * (ConditionalChrome에서 렌더링하므로 /admin 경로는 제외됩니다.)
 * 전달받은 코드 그대로: dataLayer/gtag 초기화 후 gtm.js를 비동기로 불러옵니다.
 */
export default function GoogleTag() {
  return (
    <>
      <Script
        id="gtm-src"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
        async
      />
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}
