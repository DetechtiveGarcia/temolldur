import { useRef, useCallback } from "react";

export function useRipple({ scale = 3 } = {}) {
  const ref = useRef(null);

  const onPointerMove = useCallback((event) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--y", `${event.clientY - rect.top}px`);
    el.style.setProperty("--size", `${Math.max(rect.width, rect.height) * scale}px`);
  }, [scale]);

  const onPointerLeave = useCallback(() => {
    ref.current?.style.setProperty("--size", "0px");
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}