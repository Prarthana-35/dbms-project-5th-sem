export type AxisLabel = {
  text: string;
  color?: string;
  position?: [number, number, number];
  offset?: number;
};

export const normalizeLabel = (
  labelData: string | AxisLabel | undefined,
  defaultPosition: [number, number, number]
): AxisLabel | null => {
  if (!labelData) return null;

  if (typeof labelData === 'string') {
    return {
      text: labelData,
      color: 'black',
      position: defaultPosition,
      offset: 1,
    };
  }

  return {
    ...labelData,
    color: labelData.color ?? 'black',
    position: labelData.position ?? defaultPosition,
    offset: labelData.offset ?? 1,
  };
};
