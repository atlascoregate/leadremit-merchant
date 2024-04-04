import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster, toast } from 'sonner'


export default function App({ Component, pageProps }: AppProps) {
  return (
    <main>
        <Toaster/>
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, maximum-scale=1"
      />
      <Component {...pageProps} />

    </main>
  );
}
