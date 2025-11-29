import { FC, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import type { BrainRegion } from '../../../types';

export interface BrainRegion3DProps {
  region: BrainRegion;
  position?: [number, number, number];
  scale?: number;
  onHover?: (region: BrainRegion | null) => void;
  onClick?: (region: BrainRegion) => void;
  showLabel?: boolean;
  opacity?: number;
  similarityScore?: number; 
  embeddingVector?: number[]; 
  anomalyScore?: number; 
  searchRelevance?: number; 
}

const BrainRegion3D: FC<BrainRegion3DProps> = ({
  region,
  position = [0, 0, 0],
  scale = 1,
  onHover,
  onClick,
  showLabel = true,
  opacity = 0.85,
  similarityScore,
  anomalyScore,
  searchRelevance,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [animatedScale, setAnimatedScale] = useState(scale);

  const cubeRoot = Math.cbrt(region.region_volume_cm3);
  const baseSize = cubeRoot / 10; // Scale down for visualization

  useFrame(() => {
    const targetScale = hovered ? scale * 1.15 : scale;
    setAnimatedScale((prev) => prev + (targetScale - prev) * 0.1);

    if (meshRef.current) {
      meshRef.current.scale.setScalar(animatedScale);
    }
  });

  const getRegionColor = (): string => {
    if (searchRelevance !== undefined && searchRelevance > 0.7) {
      return '#FFD700'; 
    }
    if (anomalyScore !== undefined && anomalyScore > 0.8) {
      return '#FF4444'; 
    }
    if (similarityScore !== undefined && similarityScore > 0.7) {
      return '#44FF44'; 
    }
    if (region.has_tumor === 1) {
      return '#FF0000'; 
    }
    return region.region_color || '#888888';
  };

  const getOpacity = (): number => {
    let finalOpacity = opacity;
    if (region.has_tumor === 0 && !hovered) {
      finalOpacity *= 0.6;
    }
    if (similarityScore !== undefined && similarityScore > 0.8) {
      finalOpacity = Math.min(finalOpacity * 1.2, 1);
    }
    if (hovered) {
      finalOpacity = Math.min(finalOpacity * 1.3, 1);
    }
    return finalOpacity;
  };

  const handlePointerOver = () => {
    setHovered(true);
    document.body.style.cursor = 'pointer';
    if (onHover) {
      onHover(region);
    }
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'default';
    if (onHover) {
      onHover(null);
    }
  };

  const handleClick = (event: import('@react-three/fiber').ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (onClick) {
      onClick(region);
    }
  };

  const color = getRegionColor();
  const finalOpacity = getOpacity();
  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[baseSize, 32, 32]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={finalOpacity}
          emissive={color}
          emissiveIntensity={hovered ? 0.4 : region.has_tumor ? 0.2 : 0.1}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {region.has_tumor === 1 && (
        <mesh>
          <sphereGeometry args={[baseSize * 1.05, 16, 16]} />
          <meshBasicMaterial
            color="#FF0000"
            wireframe
            transparent
            opacity={hovered ? 0.6 : 0.3}
          />
        </mesh>
      )}

      {showLabel && hovered && (
        <Text
          position={[0, baseSize + 0.5, 0]}
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="bottom"
          outlineWidth={0.02}
          outlineColor="black"
        >
          {region.region_name}
          {region.has_tumor === 1 && `\n🔴 Tumor: ${region.tumor_volume_cm3.toFixed(1)} cm³`}
          {`\nVolume: ${region.region_volume_cm3.toFixed(1)} cm³`}
        </Text>
      )}

      {similarityScore !== undefined && similarityScore > 0.5 && (
        <mesh position={[0, baseSize + 0.3, 0]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial
            color="#44FF44"
            transparent
            opacity={0.8}
            emissive="#44FF44"
            emissiveIntensity={0.5}
          />
        </mesh>
      )}

      {anomalyScore !== undefined && anomalyScore > 0.7 && (
        <mesh position={[0, baseSize + 0.3, 0]}>
          <ringGeometry args={[0.2, 0.3, 16]} />
          <meshBasicMaterial
            color="#FF4444"
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
};

export default BrainRegion3D;