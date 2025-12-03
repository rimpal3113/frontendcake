import React, { useEffect, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const requestRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      cursorRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
    };

    const animateRing = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.12;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.12;
      ringRef.current.style.transform = `translate3d(${pos.current.x - 20}px, ${pos.current.y - 20}px, 0)`;
      requestRef.current = requestAnimationFrame(animateRing);
    };

    document.addEventListener("mousemove", moveCursor);
    requestRef.current = requestAnimationFrame(animateRing);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <>
      {/* Trailing Glow Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[9998] border border-[#DCAB6B]/60 shadow-[0_0_15px_#DCAB6B80] transition-transform duration-300 ease-out"
      ></div>

      {/* Main Cursor Dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-3.5 h-3.5 bg-[#DCAB6B] rounded-full pointer-events-none z-[9999] shadow-[0_0_6px_#DCAB6B] transition-transform duration-100 ease-out"
      ></div>
    </>
  );
};

export default CustomCursor;
