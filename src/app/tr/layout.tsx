import type { ReactNode } from 'react';

export default function TurkishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <meta name="google-adsense-account" content="ca-pub-9279583389810634" />
        <template
          dangerouslySetInnerHTML={{
            __html: '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634" crossorigin="anonymous"></script>',
          }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
