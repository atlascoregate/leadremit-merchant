import React, { useState, useEffect, forwardRef, useImperativeHandle, Ref } from 'react';

export interface TimerRef {
  resetTimer: () => void;
}

const Timer = forwardRef((props: { initialSeconds: number; expiredText: string }, ref: Ref<TimerRef>) => {
  const { initialSeconds, expiredText } = props;
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const [isActive, setIsActive] = useState<boolean>(true);
  const [expired, setExpired] = useState<boolean>(false);

  useImperativeHandle(ref, () => ({
    resetTimer() {
      setSeconds(initialSeconds);
      setIsActive(true);
      setExpired(false);
    }
  }));

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive && seconds > 0) {
      timer = setTimeout(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      setExpired(true);
    }
    return () => clearTimeout(timer);
  }, [isActive, seconds, initialSeconds]);

  return (
    <div>
      {expired ? (
        <p className='text-center timer-font'>{expiredText}</p>
      ) : (
        <p className='text-center timer-font'>{seconds} seconds remaining</p>
      )}
    </div>
  );
});

export default Timer;
