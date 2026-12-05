import Script from "next/script";

const GTM_ID = "GTM-PT7CKSFZ";

/**
 * Google Tag Manager. The `gtm.start` event is what fires the container's
 * page view triggers, so it has to be queued along with the loader.
 */
export function GoogleTagManager() {
  return (
    <>
      <Script id="gtm-data-layer">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
      </Script>
      <Script
        id="gtm-loader"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
    </>
  );
}
