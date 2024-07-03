import { useEffect } from 'react';
import { getToken, handleLogOut } from '@/util/utils';

let inactivityTimer: NodeJS.Timeout;

const startInactivityTimer = (router: any, tokenExpiryTime: number) => {
  const token = getToken();
  if (!token) return;

  const isTokenExpired = checkTokenExpiration(tokenExpiryTime);
  if (isTokenExpired) {
    handleLogOut();
    router.push("/onboarding/sign-in");
    return;
  }

  inactivityTimer = setTimeout(() => {
    handleLogOut();
    router.push("/onboarding/sign-in");
  }, 60000); // 60 seconds
};

const resetInactivityTimer = () => {
  if (inactivityTimer) {
    clearTimeout(inactivityTimer);
  }
};

const handleUserActivity = (router: any, tokenExpiryTime: number) => {
  resetInactivityTimer();
  startInactivityTimer(router, tokenExpiryTime);
};

const checkTokenExpiration = (tokenExpiryTime: number) => {
  const currentTime = Date.now() / 1000;
  return tokenExpiryTime < currentTime;
};

const useIdleTimer = (router: any, tokenExpiryTime: number) => {
  useEffect(() => {
    startInactivityTimer(router, tokenExpiryTime);

    // Add event listeners to detect user activity
    const handleActivity = () => handleUserActivity(router, tokenExpiryTime);

    // Using a named function for easy cleanup
    const eventListeners = ['mousemove', 'keypress', 'touchstart'];
    eventListeners.forEach(event => window.addEventListener(event, handleActivity));

    return () => {
      // Clean up event listeners
      eventListeners.forEach(event => window.removeEventListener(event, handleActivity));
    };
  }, [router, tokenExpiryTime]); // Add router and tokenExpiryTime to the dependency array
};

export default useIdleTimer;
