import Script from "next/script";

// Microsoft Clarity 프로젝트 ID (대행사가 만든 '한국장례상조' 프로젝트)
const CLARITY_ID = "zttw3h83pc";

/**
 * Microsoft Clarity(방문자 행동 기록) 스크립트. 공개 사이트 모든 페이지에 로드됩니다.
 * 상담 고객 정보가 보이는 /admin 은 기록하지 않도록 ConditionalChrome에서 제외됩니다.
 */
export default function MicrosoftClarity() {
  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_ID}");`}
    </Script>
  );
}
