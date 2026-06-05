import React, { useState, useEffect, useRef } from "react";

function Timer({ duration, onTimeup, autoStart }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(autoStart);
  const intervalRef = useRef(null);
  const onTimeupRef = useRef(onTimeup);

  useEffect(() => {
    onTimeupRef.current = onTimeup;
  }, [onTimeup]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prevTime => {
          const newTime = prevTime - 1;
          if (newTime === 0) {
            onTimeupRef.current();
            setIsActive(false);
            return 0;
          }
          return newTime;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isActive, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white border">
      <div className="text-xl text-gray-500">
       Timeleft : {formatTime(timeLeft)}
      </div>
    </div>
  );
}

export default Timer;