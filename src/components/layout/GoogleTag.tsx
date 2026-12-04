import Script from "next/script";

// 구글 태그 매니저(GTM) 컨테이너 ID (컨테이너 안에 GA4 G-H98JTTGKQ3 태그가 있음)
const GTM_ID = "GTM-N2TPF534";

// gtm.js 보다 먼저 실행되어야 하는 초기화 스크립트입니다.
// 1) dataLayer/gtag 정의  2) GTM 시작 이벤트(gtm.start, gtm.js)  3) 전화·카카오톡 클릭 측정
// 이벤트 값에는 개인정보(이름·전화번호 등)를 넣지 않습니다. (link_url 은 tel:/카카오 링크 자체)
const INIT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
window.gtag = function(){ window.dataLayer.push(arguments); };
window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var href = a.getAttribute('href') || '';
  if (href.indexOf('tel:') === 0) {
    window.gtag('event', 'phone_click', { link_url: href, page_path: location.pathname });
  } else if (href.indexOf('pf.kakao.com') > -1 || href.indexOf('open.kakao.com') > -1) {
    window.gtag('event', 'kakao_click', { link_url: href, page_path: location.pathname });
  }
}, true);
`;

/**
 * 구글 태그 매니저 스크립트. 공개 사이트 모든 페이지에 한 번 로드됩니다.
 * (ConditionalChrome에서 렌더링하므로 /admin 경로는 제외됩니다.)
 * 초기화 스크립트(gtm-init)를 gtm.js(gtm-src)보다 먼저 두어 실행 순서를 보장합니다.
 */
export default function GoogleTag() {
  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {INIT_SCRIPT}
      </Script>
      <Script
        id="gtm-src"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
        async
      />
    </>
  );
}
