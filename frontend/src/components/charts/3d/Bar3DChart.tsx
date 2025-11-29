import { FC, useMemo, useState } from 'react';
import { Shared3DScene } from './Shared3DScene';
import { Text } from '@react-three/drei';
import { generateRandomColor } from '../../../utils/colors';
import Bar from './Bar';
import { Tooltip, TooltipContent } from './Tooltip';
import type { Bar3DChartProps } from './types';

const COLOR_SCHEMES = {
  blue: '#3b82f6',
  green: '#22c55e',
  red: '#ef4444',
  purple: '#8b5cf6',
  orange: '#f97316',
  rainbow: ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa'],
};

const BAR_WIDTH = 1;
const BAR_DEPTH = 1;

export const Bar3DChart: FC<Bar3DChartProps> = ({
  data, barSpacing = 1, colorScheme = 'blue', showGrid = true, showLabels = true, xLabel, xLabels, yLabel, zLabel, zLabels, maxHeight = 10, onBarClick,}) => {
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    position: [number, number, number];
    value: number;
    xLabel?: string;
    zLabel?: string; }>({
    visible: false, position: [0, 0, 0], value: 0, });

  const normalizedData = useMemo(() => {
    if (!Array.isArray(data)) return [[]];
    if (!Array.isArray(data[0])) return [data as number[]];
    return data as number[][];
  }, [data]);
  const scaleFactor = useMemo(() => {
    const maxValue = Math.max(...normalizedData.flat());
    return maxValue > maxHeight ? maxHeight / maxValue : 1;
  }, [normalizedData, maxHeight]);

  const barColors = useMemo(() => {
    if (colorScheme === 'random') {
      return normalizedData.map((row) => row.map(() => generateRandomColor()));
    }
    const colorValue = colorScheme as keyof typeof COLOR_SCHEMES;
    if (typeof colorScheme === 'string' && colorScheme.startsWith('#')) {
      return normalizedData.map((row) => row.map(() => colorScheme));
    }
    if (COLOR_SCHEMES[colorValue]) {
      if (Array.isArray(COLOR_SCHEMES[colorValue])) {
        const schemeColors = COLOR_SCHEMES[colorValue];
        return normalizedData.map((row, rowIndex) => {
          const rowColor = schemeColors[rowIndex % schemeColors.length];
          return row.map(() => rowColor);
        });
      } else {
        return normalizedData.map((row) =>
          row.map(() => COLOR_SCHEMES[colorValue])
        );
      }
    }
    return normalizedData.map((row) => row.map(() => COLOR_SCHEMES.blue));
  }, [normalizedData, colorScheme]);

  const chartDimensions = useMemo(() => {
    if (normalizedData.length === 0 || normalizedData[0].length === 0) {
      return { width: 0, height: 0, depth: 0 };
    }
    const maxDataValue = Math.max(...normalizedData.flat());
    const scaledMaxHeight = Math.min(maxDataValue * scaleFactor, maxHeight);
    const width =
      normalizedData[0].length * (BAR_WIDTH + barSpacing) +
      (xLabels ? BAR_WIDTH : 0) -
      barSpacing;
    const height = scaledMaxHeight + 1;
    const depth =
      normalizedData.length * (BAR_DEPTH + barSpacing) +
      (zLabels ? BAR_DEPTH : 0) -
      barSpacing;
    return { width, height, depth };
  }, [normalizedData, barSpacing, maxHeight, xLabels, zLabels, scaleFactor]);

  const centerPoint = useMemo<[number, number, number]>(() => {
    const { width, height, depth } = chartDimensions;
    return [width / 2, height / 2, depth / 2];
  }, [chartDimensions]);

  const axisLabels = useMemo(
    () => ({
      x: xLabel,
      y: yLabel,
      z: zLabel,
    }),
    [xLabel, yLabel, zLabel]
  );
  const handleBarClick = (value: number, xIndex: number, zIndex: number) => {
    if (onBarClick) {
      onBarClick({
        value,
        xIndex,
        zIndex,
        xLabel: xLabels?.[xIndex],
        zLabel: zLabels?.[zIndex],
      });
    }
  };
  return (
    <Shared3DScene
      chartDimensions={chartDimensions}
      showVerticalGrids={showGrid}
      showFloorGrid={showGrid}
      cameraTarget={centerPoint}
      autoPosition={true}
      axisLabels={axisLabels}
    >
      {normalizedData.map((row, zIndex) =>
        row.map((value, xIndex) => (
          <Bar
            key={`${zIndex}-${xIndex}`}
            height={value * scaleFactor}
            originalValue={value}
            xIndex={xIndex}
            zIndex={zIndex}
            barWidth={BAR_WIDTH}
            barDepth={BAR_DEPTH}
            barSpacing={barSpacing}
            color={barColors[zIndex][xIndex]}
            showLabel={showLabels}
            onClick={(value) => handleBarClick(value, xIndex, zIndex)}
            onHoverStart={(data) =>
              setTooltip({
                visible: true,
                position: data.position,
                value: data.value,
                xLabel: xLabels?.[xIndex],
                zLabel: zLabels?.[zIndex],
              })
            }
            onHoverEnd={() => setTooltip({ ...tooltip, visible: false })}
            xLabel={xLabels?.[xIndex]}
            zLabel={zLabels?.[zIndex]}
          />
        ))
      )}
      {zLabels &&
        normalizedData.map((_, zIndex) => {
          if (!zLabels[zIndex]) return null;

          const rightEdgePosition =
            normalizedData[0].length * (BAR_WIDTH + barSpacing);
          const zPos = zIndex * (BAR_DEPTH + barSpacing) + BAR_DEPTH / 2;
          return (
            <Text
              key={`z-label-${zIndex}`}
              position={[rightEdgePosition + 0.5, 0, zPos - BAR_DEPTH / 2]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={BAR_DEPTH / 2}
              fontWeight={700}
              color="white"
              anchorX="left"
              anchorY="middle"
            >
              {zLabels[zIndex]}
            </Text>
          );
        })}
      {xLabels &&
        normalizedData[0].map((_, xIndex) => {
          if (!xLabels[xIndex]) return null;

          const xPos = xIndex * (BAR_WIDTH + barSpacing);
          const endEdgePosition =
            normalizedData.length * (BAR_DEPTH + barSpacing) - barSpacing + BAR_DEPTH;

          return (
            <Text
              key={`x-label-${xIndex}`}
              position={[xPos, 0, endEdgePosition + 0.5]}
              rotation={[-Math.PI / 2, 0, Math.PI / 2]}
              fontSize={BAR_WIDTH / 2}
              fontWeight={700}
              color="white"
              anchorX="right"
              anchorY="middle"
            >
              {xLabels[xIndex]}
            </Text>
          );
        })}
      <Tooltip
        visible={tooltip.visible}
        position={tooltip.position}
        content={
          <TooltipContent
            value={tooltip.value}
            xLabel={tooltip.xLabel}
            yLabel={yLabel}
            zLabel={tooltip.zLabel}
          />
        }
        onClose={() => setTooltip({ ...tooltip, visible: false })}
      />
    </Shared3DScene>
  );
};