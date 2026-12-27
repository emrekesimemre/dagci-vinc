import Script from "next/script";

// TODO: Canlı ID girilmeden önce KVKK/çerez onay bandı (Consent Mode v2) ihtiyacı değerlendirilmelidir.
export default function GoogleTag() {
  const id = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID?.trim();
  if (!id) return null;

  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(id).replace(/</g, "\\u003c")});`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`}
        strategy="afterInteractive"
      />
    </>
  );
}
