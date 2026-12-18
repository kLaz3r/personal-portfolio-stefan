"use client";

import { useEffect, useState } from "react";

const ScrollProgressBar = () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (maxHeight <= 0) {
        setScroll(0);
        return;
      }
      setScroll(
        Math.min(
          100,
          Math.max(0, (document.documentElement.scrollTop / maxHeight) * 100),
        ),
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed left-0 top-0 z-[60] h-1 w-full overflow-clip bg-background-tertiary"
    >
      <div
        className="h-full bg-brand-primary"
        style={{ width: `${scroll}%` }}
      />
    </div>
  );
};

export default ScrollProgressBar;
