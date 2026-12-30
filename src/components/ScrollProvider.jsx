import React, { createContext, useContext, useEffect, useRef } from 'react';
import LocomotiveScroll from 'locomotive-scroll';

const ScrollContext = createContext();

export function ScrollProvider({ children }) {
  const containerRef = useRef(null);
  const locomotiveScrollRef = useRef(null);

  useEffect(() => {
    if (!locomotiveScrollRef.current) {
      locomotiveScrollRef.current = new LocomotiveScroll({
        el: containerRef.current,
        smooth: true,
        lerp: 0.02, // 👈 lower = smoother but slower scroll (default is 0.1)
        multiplier: 0.1, // 👈 1 = normal speed. Increase to speed up scroll
        touchMultiplier: 0.2, // 👈 faster scroll on mobile touch
        smartphone: {
          smooth: true,
          lerp: 0.08,
        },
        tablet: {
          smooth: true,
          lerp: 0.08,
        },
      });
    }

    return () => {
      if (locomotiveScrollRef.current) {
        locomotiveScrollRef.current.destroy();
        locomotiveScrollRef.current = null;
      }
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ locomotiveScrollRef }}>
      <div data-scroll-container ref={containerRef}>
        {children}
      </div>
    </ScrollContext.Provider>
  );
}

export function useLocomotive() {
  return useContext(ScrollContext);
}
