// import { useEffect, useRef } from 'react';
// import { Color } from 'three';
// import { useFrame } from '@react-three/fiber';
// import { SceneAnalysis } from '../types/SceneAnalysis';
// import { moodColorMappings, rgbToThreeColor } from '../utils/colorMappings';

// interface BackgroundAtmosphereProps {
//   sceneAnalysis: SceneAnalysis | null;
// }

// export function BackgroundAtmosphere({ sceneAnalysis }: BackgroundAtmosphereProps) {
//   const fogColorRef = useRef(new Color(0.5, 0.5, 0.5));
//   const targetColorRef = useRef(new Color(0.5, 0.5, 0.5));
//   const transitionSpeed = 0.02; // Slower for smooth 2-3 second transitions

//   useEffect(() => {
//     if (!sceneAnalysis) return;

//     const colorMapping = moodColorMappings[sceneAnalysis.mood];
//     if (!colorMapping) return;

//     // Calculate target color based on intensity
//     const primaryColor = rgbToThreeColor(colorMapping.primary);
//     const secondaryColor = rgbToThreeColor(colorMapping.secondary);

//     // Blend primary and secondary based on intensity
//     const intensityFactor = (sceneAnalysis.intensity / 10) * colorMapping.intensity_multiplier;
//     const blendFactor = Math.min(1, intensityFactor);

//     // Boost saturation by increasing the difference from neutral gray
//     const targetR = primaryColor[0] * (1 - blendFactor) + secondaryColor[0] * blendFactor;
//     const targetG = primaryColor[1] * (1 - blendFactor) + secondaryColor[1] * blendFactor;
//     const targetB = primaryColor[2] * (1 - blendFactor) + secondaryColor[2] * blendFactor;

//     // Apply saturation boost but keep it darker for readability
//     // Darken by reducing overall brightness while maintaining color
//     const darkenFactor = 0.3; // Reduce to 30% brightness (70% darker)
//     const boostedR = targetR * darkenFactor;
//     const boostedG = targetG * darkenFactor;
//     const boostedB = targetB * darkenFactor;

//     targetColorRef.current.setRGB(boostedR, boostedG, boostedB);
//   }, [sceneAnalysis]);

//   useFrame(({ scene, gl }) => {
//     // Smoothly interpolate current fog color towards target
//     fogColorRef.current.lerp(targetColorRef.current, transitionSpeed);

//     if (scene.fog) {
//       scene.fog.color.copy(fogColorRef.current);
//     }

//     // For AR passthrough: make background transparent but tint with color
//     // Use gl.setClearColor with alpha for transparency
//     gl.setClearColor(fogColorRef.current, 0.3); // 0.3 alpha for subtle tint over passthrough
//     scene.background = null; // Remove solid background for AR passthrough
//   });

//   return null;
// }

import { useEffect, useRef } from 'react';
import { Color, Fog } from 'three';
import { useFrame } from '@react-three/fiber';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { moodColorMappings, rgbToThreeColor } from '../utils/colorMappings';

interface BackgroundAtmosphereProps {
  sceneAnalysis: SceneAnalysis | null;
}

export function BackgroundAtmosphere({ sceneAnalysis }: BackgroundAtmosphereProps) {
  const fogColorRef = useRef(new Color(0.5, 0.5, 0.5));
  const targetColorRef = useRef(new Color(0.5, 0.5, 0.5));
  const transitionSpeed = 0.02; // Slower for smooth 2-3 second transitions

  useEffect(() => {
    if (!sceneAnalysis) return;

    const colorMapping = moodColorMappings[sceneAnalysis.mood];
    if (!colorMapping) return;

    // Calculate target color based on intensity
    const primaryColor = rgbToThreeColor(colorMapping.primary);
    const secondaryColor = rgbToThreeColor(colorMapping.secondary);

    // Blend primary and secondary based on intensity
    const intensityFactor = (sceneAnalysis.intensity / 10) * colorMapping.intensity_multiplier;
    const blendFactor = Math.min(1, intensityFactor);

    const targetR = primaryColor[0] * (1 - blendFactor) + secondaryColor[0] * blendFactor;
    const targetG = primaryColor[1] * (1 - blendFactor) + secondaryColor[1] * blendFactor;
    const targetB = primaryColor[2] * (1 - blendFactor) + secondaryColor[2] * blendFactor;

    // CHANGED: Make it brighter (60% instead of 30%) so it's actually visible
    const darkenFactor = 0.6;
    const boostedR = targetR * darkenFactor;
    const boostedG = targetG * darkenFactor;
    const boostedB = targetB * darkenFactor;

    targetColorRef.current.setRGB(boostedR, boostedG, boostedB);
  }, [sceneAnalysis]);

  useFrame(({ scene, gl }) => {
    // Smoothly interpolate current fog color towards target
    fogColorRef.current.lerp(targetColorRef.current, transitionSpeed);

    // CHANGED: Add actual fog to the scene for atmospheric effect
    if (!scene.fog) {
      scene.fog = new Fog(fogColorRef.current, 4, 8); // starts at 3m, fully fogged at 8m
    } else {
      scene.fog.color.copy(fogColorRef.current);
    }

    // CHANGED: More visible tint over passthrough (0.5 instead of 0.3)
    gl.setClearColor(fogColorRef.current, 1.0);
    scene.background = null; // Keep passthrough transparent
  });

  return null;
}