import { useState, useCallback, useRef } from "react";

interface TiltState {
  rotateX: number;
  rotateY: number;
  scale: number;
}

export const useTilt = (maxTilt: number = 10) => {
  const [tiltState, setTiltState] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
  });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centreX = rect.left + rect.width / 2;
      const centreY = rect.top + rect.height / 2;

      const mouseX = e.clientX - centreX;
      const mouseY = e.clientY - centreY;

      const rotateX = (-mouseY / (rect.height / 2)) * maxTilt;
      const rotateY = (mouseX / (rect.width / 2)) * maxTilt;

      setTiltState({
        rotateX,
        rotateY,
        scale: 1.02,
      });
    },
    [maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    setTiltState({
      rotateX: 0,
      rotateY: 0,
      scale: 1,
    });
  }, []);

  const tiltStyle = {
    transform: `perspective(1000px) rotateX(${tiltState.rotateX}deg) rotateY(${tiltState.rotateY}deg) scale(${tiltState.scale})`,
    transition: "transform 0.15s ease-out",
  };

  return {
    ref,
    tiltStyle,
    handleMouseMove,
    handleMouseLeave,
  };
};
