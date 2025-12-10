import { useEffect, useRef } from 'react';
import { Color, Fog } from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { moodColorMappings, rgbToThreeColor } from '../utils/colorMappings';
import { TerminalLogger } from '../utils/terminalLogger';

interface MoodFogProps {
  sceneAnalysis: SceneAnalysis | null;
}

export function MoodFog({ sceneAnalysis }: MoodFogProps) {
  const { scene } = useThree();
  const currentColorRef = useRef(new Color(0.2, 0.2, 0.2)); // Start with dark gray
  const targetColorRef = useRef(new Color(0.2, 0.2, 0.2));
  const transitionSpeed = 0.015; // Slow smooth transition

  // Update target color when scene analysis changes
  useEffect(() => {
    if (!sceneAnalysis) {
      TerminalLogger.info('MOODFOG', 'No scene analysis, using default gray');
      targetColorRef.current.setRGB(0.2, 0.2, 0.2);
      return;
    }

    const colorMapping = moodColorMappings[sceneAnalysis.mood];
    if (!colorMapping) {
      TerminalLogger.warn('MOODFOG', `No color mapping for mood: ${sceneAnalysis.mood}`);
      return;
    }

    TerminalLogger.success('MOODFOG', `Updating fog to mood: ${sceneAnalysis.mood}`);

    // Get the primary and secondary colors
    const primaryColor = rgbToThreeColor(colorMapping.primary);
    const secondaryColor = rgbToThreeColor(colorMapping.secondary);

    // Blend based on intensity
    const intensityFactor = (sceneAnalysis.intensity / 10) * colorMapping.intensity_multiplier;
    const blendFactor = Math.min(1, intensityFactor);

    const targetR = primaryColor[0] * (1 - blendFactor) + secondaryColor[0] * blendFactor;
    const targetG = primaryColor[1] * (1 - blendFactor) + secondaryColor[1] * blendFactor;
    const targetB = primaryColor[2] * (1 - blendFactor) + secondaryColor[2] * blendFactor;

    // Keep it visible but not overwhelming (0.5 = 50% brightness)
    const brightnessFactor = 0.5;
    
    targetColorRef.current.setRGB(
      targetR * brightnessFactor,
      targetG * brightnessFactor,
      targetB * brightnessFactor
    );

    TerminalLogger.info('MOODFOG', `Target color: R:${targetR.toFixed(2)} G:${targetG.toFixed(2)} B:${targetB.toFixed(2)}`);
  }, [sceneAnalysis]);

  // Smoothly transition fog color every frame
  useFrame(() => {
    // Lerp (interpolate) current color towards target
    currentColorRef.current.lerp(targetColorRef.current, transitionSpeed);

    // Create or update fog
    if (!scene.fog) {
      // Fog parameters: color, near (where fog starts), far (where fog is 100%)
      scene.fog = new Fog(currentColorRef.current, 2, 10);
      TerminalLogger.success('MOODFOG', 'Fog created');
    } else {
      // Update existing fog color
      (scene.fog as Fog).color.copy(currentColorRef.current);
    }
  });

  // This component doesn't render anything visible itself
  // It just modifies the scene's fog property
  return null;
}