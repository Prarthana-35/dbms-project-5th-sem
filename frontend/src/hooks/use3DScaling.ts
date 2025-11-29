import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

export const use3DScaling = (
  targetHeight: number,
  options: {
    duration?: number;
    labelRef?: React.RefObject<THREE.Mesh>;
    originalValue?: number;
  } = {}
) => {
  const { duration = 0.5, labelRef, originalValue = 0 } = options;
  const meshRef = useRef<THREE.Mesh>(null);
  const [currentHeight, setCurrentHeight] = useState(0);
  const [displayValue, setDisplayValue] = useState(0);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }
      const elapsed = (timestamp - startTimeRef.current) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const animatedHeight = targetHeight * easeProgress;
      const animatedValue = originalValue * easeProgress;

      setCurrentHeight(animatedHeight);
      setDisplayValue(Math.round(animatedValue));
      if (meshRef.current) {
        meshRef.current.scale.y = easeProgress;
        meshRef.current.position.y = animatedHeight / 2;
      }
      if (labelRef?.current) {
        labelRef.current.position.y = animatedHeight;
      }
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [targetHeight, duration, originalValue, labelRef]);

  return { meshRef, displayValue, currentHeight };
};
