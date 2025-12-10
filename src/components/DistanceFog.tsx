import { useEffect, useRef } from 'react';
import { Color, Fog } from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { moodColorMappings, rgbToThreeColor } from '../utils/colorMappings';
import { TerminalLogger } from '../utils/terminalLogger';

interface DistanceFogProps {
  sceneAnalysis: SceneAnalysis | null;
}

export function DistanceFog({ sceneAnalysis }: DistanceFogProps) {
  const { scene } = useThree();
  const currentColorRef = useRef(new Color(0.3, 0.3, 0.3)); // Start with dark gray
  const targetColorRef = useRef(new Color(0.3, 0.3, 0.3));
  const transitionSpeed = 0.02;

  useEffect(() => {
    if (!sceneAnalysis) {
      TerminalLogger.info('DISTANCEFOG', 'No scene analysis, using default gray fog');
      targetColorRef.current.setRGB(0.3, 0.3, 0.3);
      return;
    }

    const colorMapping = moodColorMappings[sceneAnalysis.mood];
    if (!colorMapping) {
      TerminalLogger.warn('DISTANCEFOG', `No color mapping for mood: ${sceneAnalysis.mood}`);
      return;
    }

    TerminalLogger.success('DISTANCEFOG', `Fog changing to mood: ${sceneAnalysis.mood}, intensity: ${sceneAnalysis.intensity}`);

    const primaryColor = rgbToThreeColor(colorMapping.primary);
    const secondaryColor = rgbToThreeColor(colorMapping.secondary);

    // Blend based on intensity
    const intensityFactor = (sceneAnalysis.intensity / 10) * colorMapping.intensity_multiplier;
    const blendFactor = Math.min(1, intensityFactor);

    const targetR = primaryColor[0] * (1 - blendFactor) + secondaryColor[0] * blendFactor;
    const targetG = primaryColor[1] * (1 - blendFactor) + secondaryColor[1] * blendFactor;
    const targetB = primaryColor[2] * (1 - blendFactor) + secondaryColor[2] * blendFactor;

    // Keep full color brightness for dramatic fog
    targetColorRef.current.setRGB(targetR, targetG, targetB);

    TerminalLogger.info('DISTANCEFOG', `Fog color: R:${targetR.toFixed(2)} G:${targetG.toFixed(2)} B:${targetB.toFixed(2)}`);
  }, [sceneAnalysis]);

  useFrame(() => {
    // Smoothly transition current color to target
    currentColorRef.current.lerp(targetColorRef.current, transitionSpeed);

    // Create or update the fog
    if (!scene.fog) {
      // Fog(color, near, far)
      // near: 1m - fog starts (your reading area stays clear)
      // far: 4m - fog is fully opaque (distant objects fully tinted)
      scene.fog = new Fog(currentColorRef.current, 1.0, 4.0);
      TerminalLogger.success('DISTANCEFOG', 'Distance-based fog created: near=1m, far=4m');
    } else {
      // Update existing fog color
      (scene.fog as Fog).color.copy(currentColorRef.current);
    }
  });

  // This component doesn't render anything, just modifies scene.fog
  return null;
}