import { useState, useCallback, type MouseEvent, type CSSProperties } from "react";

type ParallaxStyle = CSSProperties;

export const useParallax = (
  intensity: number = 8,
): {
  style: ParallaxStyle;
  handlers: {
    onMouseMove: (e: MouseEvent<HTMLDivElement>) => void;
    onMouseLeave: () => void;
  };
} => {
  const [style, setStyle] = useState<ParallaxStyle>({
    transform: "perspective(800px) rotateX(0deg) rotateY(0deg)",
    transition: "transform 0.1s ease-out",
  });

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      setStyle({
        transform: `perspective(800px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg)`,
        transition: "transform 0.1s ease-out",
      });
    },
    [intensity],
  );

  const onMouseLeave = useCallback(() => {
    setStyle({
      transform: "perspective(800px) rotateX(0deg) rotateY(0deg)",
      transition: "transform 0.3s ease-out",
    });
  }, []);

  return { style, handlers: { onMouseMove, onMouseLeave } };
};
