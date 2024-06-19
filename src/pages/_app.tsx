import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster } from "sonner";
import SharedState from "@/context/sharedState";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-plus",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SharedState>
      <main className={`${inter.variable} font-sans`}>
        <Toaster position="top-center" richColors />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
        <Component {...pageProps} />
      </main>
    </SharedState>
  );
}
