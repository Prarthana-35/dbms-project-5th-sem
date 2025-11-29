export type BarProps = {
  height: number;
  originalValue: number;
  xIndex: number;
  zIndex: number;
  barWidth: number;
  barDepth: number;
  barSpacing: number;
  color: string;
  showLabel?: boolean;
  onClick?: (value: number) => void;
  showEdges?: boolean;
  edgeColor?: string;
  edgeThickness?: number;
  onHoverStart?: (data: { value: number; position: [number, number, number]; xLabel?: string; zLabel?: string }) => void;
  onHoverEnd?: () => void;
  xLabel?: string;
  zLabel?: string;
};

export type BarChartData = number[][] | number[];

export type Bar3DChartProps = {
  data: BarChartData;
  barSpacing?: number;
  colorScheme?: string | string[] | string[][];
  showGrid?: boolean;
  showLabels?: boolean;
  xLabel?: string;
  yLabel?: string;
  zLabel?: string;
  xLabels?: string[];
  zLabels?: string[];
  maxHeight?: number;
  onBarClick?: (data: {
    value: number;
    xIndex: number;
    zIndex: number;
    xLabel?: string;
    zLabel?: string;
  }) => void;
};

export type AxisLabel = {
  text: string;
  color?: string;
  fontFamily?: string;
  fontSize?: number;
  position?: [number, number, number];
  offset?: number;
};

export type AxisLabels = {
  x?: string | AxisLabel;
  y?: string | AxisLabel;
  z?: string | AxisLabel;
};

export type GridConfig = {
  size?: number;
  color?: string;
  offset?: number;
};

export type SceneProps = {
  axisLabels?: AxisLabels;
  showFloorGrid?: boolean;
  showVerticalGrids?: boolean;
  gridConfig?: GridConfig;
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
  backgroundColor?: string;
  children?: React.ReactNode;
  chartDimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  autoPosition?: boolean;
};
