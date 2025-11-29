import React from 'react';
import { Html } from '@react-three/drei';
import { Paper, Typography } from '@mui/material';

export const Tooltip: React.FC<{
  visible: boolean;
  position: [number, number, number];
  content: React.ReactNode;
  onClose: () => void;
}> = ({ visible, position, content }) => {
  if (!visible) return null;

  return (
    <group position={position}>
      <Html
        center
        distanceFactor={10}
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {content}
      </Html>
    </group>
  );
};

export const TooltipContent: React.FC<{
  value: number;
  xLabel?: string;
  yLabel?: string;
  zLabel?: string;
}> = ({ value, xLabel, yLabel, zLabel }) => {
  return (
    <Paper
      elevation={8}
      sx={{
        background: 'rgba(26, 26, 26, 0.95)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(102, 126, 234, 0.3)',
        borderRadius: 2,
        p: 1.5,
        minWidth: 120,
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea', mb: 0.5 }}>
        {value}
      </Typography>
      {xLabel && (
        <Typography variant="caption" sx={{ display: 'block', color: '#aaa' }}>
          X: {xLabel}
        </Typography>
      )}
      {yLabel && (
        <Typography variant="caption" sx={{ display: 'block', color: '#aaa' }}>
          Y: {yLabel}
        </Typography>
      )}
      {zLabel && (
        <Typography variant="caption" sx={{ display: 'block', color: '#aaa' }}>
          Z: {zLabel}
        </Typography>
      )}
    </Paper>
  );
};
