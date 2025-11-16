import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Mobile Optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=yes" />
        
        {/* PWA & Theme */}
        <meta name="theme-color" content="#1c1917" />
        <meta name="msapplication-TileColor" content="#1c1917" />
        
        {/* SEO */}
        <meta name="description" content="Rio Nido Lodge Travel Planner - Your curated local experience in the Russian River Valley" />
        <meta name="keywords" content="Rio Nido, Russian River, wine tasting, Sonoma County, travel planner, boutique hotel" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Rio Nido Lodge Travel Planner" />
        <meta property="og:description" content="Our gift to you; a curated local experience" />
        <meta property="og:type" content="website" />
        
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      <body className="bg-black">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
