import Tracker from "@openreplay/tracker";
import useAuthentication from "@/stores/useAuthentication";
import { useEffect } from "react";

const useOpenReplay = () => {
  const { email, business_type, business_name } =
    useAuthentication().user || {};

//   const [tracker, setTracker] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const tracker = new Tracker({
        projectKey: process.env.NEXT_PUBLIC_OPEN_REPLAY_KEY as string,
      });

      tracker.start({
        userID: email,
        metadata: {
          business_name,
          business_type,
        },
      });
    }
  }, [business_name, business_type, email]);

  return null;

  //   useEffect(() => {
  //     (async function () {
  //       try {
  //         const { default: Tracker } = await import("@openreplay/tracker");
  //         const openReplayTracker = new Tracker({
  //           projectKey: process.env.NEXT_PUBLIC_OPEN_REPLAY_KEY as string,
  //           __DISABLE_SECURE_MODE: true,
  //         });

  //         setTracker(openReplayTracker);
  //         openReplayTracker.start({
  //           userID: email,
  //           metadata: {
  //             business_name,
  //             business_type,
  //           },
  //         });

  //         // Optional cleanup
  //         return () => {
  //           openReplayTracker.stop();
  //         };
  //       } catch (error) {
  //         console.error("Failed to initialize OpenReplay tracker", error);
  //       }
  //     })();
  //   }, []);

  //   return tracker;
};

export default useOpenReplay;
