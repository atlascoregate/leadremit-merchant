import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster, toast } from "sonner";
import SharedState from "@/context/sharedState";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SharedState>
      <main>
        <Toaster position="top-center" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
        <Component {...pageProps} />
      </main>
    </SharedState>
  );
}
