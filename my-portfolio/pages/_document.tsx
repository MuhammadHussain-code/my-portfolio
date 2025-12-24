import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        {/* Preconnect to Google Fonts for better performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#0d0d0f" />
        
        {/* Apple touch icon */}
        <link rel="apple-touch-icon" href="/favicon.ico" />
      </Head>
      <body className="bg-dark-950 text-white antialiased scrollbar-custom">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
