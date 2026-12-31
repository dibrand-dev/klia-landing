'use client'

import { usePathname } from 'next/navigation'

// GTM y Meta Pixel no deben cargar en /chat-soporte (página aislada para embeberse por iframe)
const EXCLUDED_ROUTES = ['/chat-soporte']

export function AnalyticsHead() {
  const pathname = usePathname()
  if (EXCLUDED_ROUTES.includes(pathname)) return null

  return (
    <>
      {/* Google Tag Manager */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NRJKS2G7');`,
        }}
      />
      {/* Meta Pixel — el chequeo de hostname va DENTRO del script: gatearlo desde
          React lo montaría recién tras la hidratación y, al insertarse vía
          dangerouslySetInnerHTML, el navegador nunca ejecuta ese <script>. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `var h=window.location.hostname;if(h==='klia.com.ar'||h.endsWith('.klia.com.ar')){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1330774269119331');fbq('track','PageView');}`,
        }}
      />
    </>
  )
}

export function AnalyticsBody() {
  const pathname = usePathname()
  if (EXCLUDED_ROUTES.includes(pathname)) return null

  return (
    <noscript>
      <iframe
        src="https://www.googletagmanager.com/ns.html?id=GTM-NRJKS2G7"
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  )
}
