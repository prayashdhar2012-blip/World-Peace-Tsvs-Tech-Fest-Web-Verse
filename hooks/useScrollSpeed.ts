"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollSpeed() {
  const [speed, setSpeed] = useState(0);
  const lastScrollPos = useRef(0);
  // eslint-disable-next-line react-hooks/purity
  const lastTime = useRef(performance.now());
  const frameId = useRef<number>(0);

  useEffect(() => {
    const calcSpeed = () => {
      const currentScrollPos = window.scrollY;
      const currentTime = performance.now();
      
      const distance = Math.abs(currentScrollPos - lastScrollPos.current);
      const timeDiff = currentTime - lastTime.current;
      
      if (timeDiff > 0) {
        const currentSpeed = (distance / timeDiff) * 100; // pixels per 100ms approx
        setSpeed(currentSpeed);
      }

      lastScrollPos.current = currentScrollPos;
      lastTime.current = currentTime;
      
      frameId.current = requestAnimationFrame(calcSpeed);
    };

    frameId.current = requestAnimationFrame(calcSpeed);
    return () => cancelAnimationFrame(frameId.current);
  }, []);

  return speed;
}
