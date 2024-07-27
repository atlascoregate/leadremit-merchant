import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster } from "sonner";
import SharedState from "@/context/sharedState";
import { Inter } from "next/font/google";
import { useEffect, useRef, MutableRefObject } from "react";
import { handleLogOut } from "@/util/utils";
import { getToken } from "@/util/utils";
// import useOpenReplay from "@/hooks/useOpenReplay";
import dynamic from "next/dynamic";

const OpenReplayClient = dynamic(
  () => import("@/components/OpenReplayClient"),
  { ssr: false }
);

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-plus",
});

export default function App({ Component, pageProps }: AppProps) {
  // useOpenReplay();

  const logoutTimer: MutableRefObject<any> = useRef(null);

  const startLogoutTimer = () => {
    const isAuthenticated = getToken();
    if (!isAuthenticated) return;

    if (logoutTimer.current) clearTimeout(logoutTimer.current);
    logoutTimer.current = setTimeout(() => {
      handleLogOut();
    }, 300000); // 5 minutes
  };

  useEffect(() => {
    startLogoutTimer();

    const handleUserActivity = () => {
      startLogoutTimer();
    };

    // Set up event listeners for user activity
    window.addEventListener("mousemove", handleUserActivity);
    window.addEventListener("keydown", handleUserActivity);
    window.addEventListener("scroll", handleUserActivity);
    window.addEventListener("click", handleUserActivity);

    return () => {
      if (logoutTimer.current) clearTimeout(logoutTimer.current);
      // Clean up event listeners
      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
      window.removeEventListener("scroll", handleUserActivity);
      window.removeEventListener("click", handleUserActivity);
    };
  }, []);

  return (
    <SharedState>
      <main className={`${inter.variable} font-sans`}>
        <Toaster position="top-center" richColors />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
        <OpenReplayClient />
        <Component {...pageProps} />
      </main>
    </SharedState>
  );
}
