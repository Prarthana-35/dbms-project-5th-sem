import { FC, useMemo, useState } from 'react';
import { Shared3DScene } from './Shared3DScene';
import BrainRegion3D from './BrainRegion3D';
import { Tooltip, TooltipContent } from './Tooltip';
import { Paper, Typography, Box, Chip } from '@mui/material';
import type { BrainRegion, Segmentation } from '../../../types';

export interface BrainScan3DProps {
  segmentation?: Segmentation;
  regions?: BrainRegion[];
  
  showGrid?: boolean;
  showLabels?: boolean;
  backgroundColor?: string;
  
  similarityData?: {
    regionId: number;
    score: number;
  }[];
  embeddingVectors?: {
    regionId: number;
    vector: number[];
  }[];
  anomalyScores?: {
    regionId: number;
    score: number;
  }[];
  searchResults?: {
    regionId: number;
    relevance: number;
  }[];
  onRegionClick?: (region: BrainRegion) => void;
  onRegionHover?: (region: BrainRegion | null) => void;
}

const BrainScan3D: FC<BrainScan3DProps> = ({
  segmentation,
  regions = [],
  showGrid = true,
  showLabels = true,
  backgroundColor = 'transparent',
  similarityData,
  anomalyScores,
  searchResults,
  onRegionClick,
  onRegionHover,
}) => {
  const [hoveredRegion, setHoveredRegion] = useState<BrainRegion | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<[number, number, number]>([0, 0, 0]);

  const regionPositions = useMemo(() => {
    const positions: Record<string, [number, number, number]> = {
      'Frontal Lobe': [0, 2, 2],
      'Temporal Lobe': [-2, -1, 0],
      'Parietal Lobe': [0, 2, -1],
      'Occipital Lobe': [0, 0, -3],
      'Cerebellum': [0, -2, -1],
      'Brain Stem': [0, -3, 0],
      'Corpus Callosum': [0, 1, 0],
      'Thalamus': [0, 0, 0],
      'Hippocampus': [-1, -1, 1],
      'Amygdala': [-1.5, -1, 1.5],
      'Basal Ganglia': [0, -0.5, 0.5],
      'Ventricles': [0, 0.5, 0],
    };

    return positions;
  }, []);

  const getSimilarityScore = (regionId: number): number | undefined => {
    return similarityData?.find((s) => s.regionId === regionId)?.score;
  };

  const getAnomalyScore = (regionId: number): number | undefined => {
    return anomalyScores?.find((a) => a.regionId === regionId)?.score;
  };

  const getSearchRelevance = (regionId: number): number | undefined => {
    return searchResults?.find((r) => r.regionId === regionId)?.relevance;
  };

  const chartDimensions = useMemo(() => {
    return {
      width: 12,
      height: 12,
      depth: 12,
    };
  }, []);

  const stats = useMemo(() => {
    const totalVolume = regions.reduce((sum, r) => sum + r.region_volume_cm3, 0);
    const tumorRegions = regions.filter((r) => r.has_tumor === 1);
    const totalTumorVolume = tumorRegions.reduce((sum, r) => sum + r.tumor_volume_cm3, 0);
    const healthyVolume = totalVolume - totalTumorVolume;

    return {
      totalVolume,
      tumorVolume: totalTumorVolume,
      healthyVolume,
      tumorCount: tumorRegions.length,
      regionCount: regions.length,
    };
  }, [regions]);

  const handleRegionHover = (region: BrainRegion | null) => {
    setHoveredRegion(region);
    
    if (region) {
      const position = regionPositions[region.region_name] || [0, 0, 0];
      const cubeRoot = Math.cbrt(region.region_volume_cm3);
      const baseSize = cubeRoot / 10;
      setTooltipPosition([position[0], position[1] + baseSize + 0.5, position[2]]);
    }

    if (onRegionHover) {
      onRegionHover(region);
    }
  };

  const handleRegionClick = (region: BrainRegion) => {
    if (onRegionClick) {
      onRegionClick(region);
    }
  };

  if (regions.length === 0) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(26, 26, 26, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: 2,
          border: '1px solid rgba(102, 126, 234, 0.3)',
        }}
      >
        <Typography variant="h6" color="text.secondary">
          No brain scan data available
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100%', position: 'relative' }}>
      <Paper
        elevation={4}
        sx={{
          position: 'absolute',
          top: 16,
          left: 16,
          zIndex: 10,
          background: 'rgba(26, 26, 26, 0.9)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(102, 126, 234, 0.3)',
          p: 2,
          minWidth: 250,
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#667eea' }}>
          Brain Scan Analysis
        </Typography>

        {segmentation && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" color="text.secondary">
              Model: {segmentation.model_used}
            </Typography>
            <br />
            <Typography variant="caption" color="text.secondary">
              Confidence: {(segmentation.confidence_score * 100).toFixed(1)}%
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Total Volume
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {stats.totalVolume.toFixed(1)} cm³
            </Typography>
          </Box>

          {stats.tumorVolume > 0 && (
            <>
              <Box>
                <Typography variant="caption" sx={{ color: '#f5576c' }}>
                  Tumor Volume
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#f5576c' }}>
                  {stats.tumorVolume.toFixed(1)} cm³
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Tumor Regions
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {stats.tumorCount} of {stats.regionCount}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#4ECDC4' }}>
                  Healthy Volume
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#4ECDC4' }}>
                  {stats.healthyVolume.toFixed(1)} cm³
                </Typography>
              </Box>
            </>
          )}
        </Box>

        <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(102, 126, 234, 0.3)' }}>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
            Regions ({regions.length})
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {regions.slice(0, 6).map((region) => (
              <Chip
                key={region.id}
                label={region.region_name}
                size="small"
                sx={{
                  background: region.has_tumor === 1 ? '#f5576c' : region.region_color,
                  color: 'white',
                  fontSize: '0.7rem',
                  height: 20,
                }}
              />
            ))}
            {regions.length > 6 && (
              <Chip
                label={`+${regions.length - 6} more`}
                size="small"
                sx={{
                  background: 'rgba(102, 126, 234, 0.5)',
                  color: 'white',
                  fontSize: '0.7rem',
                  height: 20,
                }}
              />
            )}
          </Box>
        </Box>
      </Paper>

      <Box sx={{ height: '100%', width: '100%' }}>
        <Shared3DScene
          chartDimensions={chartDimensions}
          showFloorGrid={showGrid}
          showVerticalGrids={false}
          backgroundColor={backgroundColor}
          cameraPosition={[15, 10, 15]}
          cameraTarget={[0, 0, 0]}
          axisLabels={{
            x: 'Left ← → Right',
            y: 'Inferior ← → Superior',
            z: 'Posterior ← → Anterior',
          }}
        >
          {regions.map((region) => {
            const position = regionPositions[region.region_name] || [
              (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 8,
            ];

            return (
              <BrainRegion3D
                key={region.id}
                region={region}
                position={position}
                onHover={handleRegionHover}
                onClick={handleRegionClick}
                showLabel={showLabels}
                similarityScore={getSimilarityScore(region.id)}
                anomalyScore={getAnomalyScore(region.id)}
                searchRelevance={getSearchRelevance(region.id)}
              />
            );
          })}

          {hoveredRegion && (
            <Tooltip
              visible={true}
              position={tooltipPosition}
              content={
                <TooltipContent
                  value={hoveredRegion.region_volume_cm3}
                  xLabel={hoveredRegion.region_name}
                  yLabel={hoveredRegion.has_tumor === 1 ? `Tumor: ${hoveredRegion.tumor_volume_cm3.toFixed(1)} cm³` : 'Healthy'}
                  zLabel={`ID: ${hoveredRegion.id}`}
                />
              }
              onClose={() => handleRegionHover(null)}
            />
          )}
        </Shared3DScene>
      </Box>
    </Box>
  );
};

export default BrainScan3D;
