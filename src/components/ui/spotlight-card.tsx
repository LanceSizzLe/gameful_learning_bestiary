import { useRef, useCallback, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  spotlightSize?: number;
  borderWidth?: number;
}

export const SpotlightCard = ({
  children,
  className,
  spotlightColor = "154 100% 50%", // Primary HSL
  spotlightSize = 250,
  borderWidth = 1,
}: SpotlightCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      containerRef.current.style.setProperty("--spotlight-x", `${x}px`);
      containerRef.current.style.setProperty("--spotlight-y", `${y}px`);
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty("--spotlight-x", `-9999px`);
    containerRef.current.style.setProperty("--spotlight-y", `-9999px`);
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("spotlight-card", className)}
      style={
        {
          "--spotlight-color": spotlightColor,
          "--spotlight-size": `${spotlightSize}px`,
          "--border-width": `${borderWidth}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};
