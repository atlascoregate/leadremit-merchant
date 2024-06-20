import { useEffect } from 'react';
import { getToken, removeCookies } from '@/util/utils';

let inactivityTimer: any;

const startInactivityTimer = (router: any) => {
  const isAuthenticated = getToken();
  if (!isAuthenticated) return;

  inactivityTimer = setTimeout(() => {
    logoutUser();
    router.push("/");
  }, 300000);
};

const resetInactivityTimer = () => {
  clearTimeout(inactivityTimer);
};

const handleUserActivity = (router: any) => {
  resetInactivityTimer();
  startInactivityTimer(router);
};

const useIdleTimer = (router: any) => {
  useEffect(() => {
    startInactivityTimer(router);

    // Add event listeners to detect user activity
    const handleActivity = () => handleUserActivity(router);
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keypress', handleActivity);
    window.addEventListener('touchstart', handleActivity);

    return () => {
      // Clean up event listeners
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keypress', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
    };
  }, []);
};

const logoutUser = () => {
  removeCookies([
    "token",
    "expiresIn",
    "refreshToken",
    "lastTokenRefreshTime",
  ]);
  localStorage.clear();
};

export default useIdleTimer;