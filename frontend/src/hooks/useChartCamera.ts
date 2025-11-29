import { useMemo } from 'react';

export const useChartCamera = (
  chartDimensions?: { width: number; height: number; depth: number },
  autoPosition?: boolean,
  cameraPosition?: [number, number, number],
  cameraTarget?: [number, number, number]
) => {
  const calculatedCameraPosition = useMemo<[number, number, number]>(() => {
    if (!autoPosition || !chartDimensions) {
      return cameraPosition ?? [12, 15, 16];
    }

    const { width, height, depth } = chartDimensions;
    const maxDimension = Math.max(width, height, depth);
    const distance = maxDimension * 2;

    return [distance * 0.6, distance * 0.8, distance * 0.9];
  }, [autoPosition, chartDimensions, cameraPosition]);

  const calculatedCameraTarget = useMemo<[number, number, number]>(() => {
    if (!autoPosition || !chartDimensions) {
      return cameraTarget ?? [6, 4, 0];
    }

    const { width, height, depth } = chartDimensions;
    return [width / 2, height / 2, depth / 2];
  }, [autoPosition, chartDimensions, cameraTarget]);

  return { calculatedCameraPosition, calculatedCameraTarget };
};
