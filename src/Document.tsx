import { HydrationScript, type JSX } from "@solidjs/web";

const siteUrl = "https://xlc-dev.github.io/chromatic/";
const bannerUrl = `${siteUrl}og.png`;
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export default function Document(props: { children?: JSX.Element }) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Web-based colorscheme generator for your terminal, editor, window manager, and desktop. Pick colors by hand or extract them from an image."
        />
        <meta name="author" content="xlc-dev" />
        <meta name="theme-color" content="#58a6ff" />

        <link rel="canonical" href={siteUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:site_name" content="Chromatic" />
        <meta property="og:title" content="Chromatic - Colorscheme Generator" />
        <meta
          property="og:description"
          content="Web-based colorscheme generator for your terminal, editor, window manager, and desktop. Pick colors by hand or extract them from an image."
        />
        <meta property="og:image" content={bannerUrl} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Chromatic logo with a palette of 16 terminal colors"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Chromatic - Colorscheme Generator" />
        <meta
          name="twitter:description"
          content="Web-based colorscheme generator for your terminal, editor, window manager, and desktop. Pick colors by hand or extract them from an image."
        />
        <meta name="twitter:image" content={bannerUrl} />
        <meta
          name="twitter:image:alt"
          content="Chromatic logo with a palette of 16 terminal colors"
        />

        <link rel="icon" type="image/svg+xml" href={asset("favicon.svg")} />
        <link rel="icon" type="image/x-icon" href={asset("favicon.ico")} />
        <link rel="apple-touch-icon" href={asset("apple-touch-icon.png")} />
        <link rel="manifest" href={asset("site.webmanifest")} />

        <title>Chromatic - Colorscheme Generator</title>

        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
