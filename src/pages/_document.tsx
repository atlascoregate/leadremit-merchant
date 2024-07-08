import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <link rel="icon" href="/sarepay.png" />
      <meta
        property="og:title"
        content="Manage your business, create virtual accounts and payment links"
        key="title"
      />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
