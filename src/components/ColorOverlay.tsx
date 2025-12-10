// // import { useEffect, useRef } from 'react';
// // import { Color } from 'three';
// // import { useFrame } from '@react-three/fiber';
// // import { SceneAnalysis } from '../types/SceneAnalysis';
// // import { moodColorMappings, rgbToThreeColor } from '../utils/colorMappings';
// // import { TerminalLogger } from '../utils/terminalLogger';

// // interface ColorOverlayProps {
// //   sceneAnalysis: SceneAnalysis | null;
// // }

// // export function ColorOverlay({ sceneAnalysis }: ColorOverlayProps) {
// //   const meshRef = useRef<any>(null);
// //   const currentColorRef = useRef(new Color(0.2, 0.2, 0.2));
// //   const targetColorRef = useRef(new Color(0.2, 0.2, 0.2));
// //   const transitionSpeed = 0.015;

// //   useEffect(() => {
// //     if (!sceneAnalysis) {
// //       TerminalLogger.info('COLOROVERLAY', 'No scene analysis, using default');
// //       targetColorRef.current.setRGB(0.2, 0.2, 0.2);
// //       return;
// //     }

// //     const colorMapping = moodColorMappings[sceneAnalysis.mood];
// //     if (!colorMapping) {
// //       TerminalLogger.warn('COLOROVERLAY', `No color mapping for mood: ${sceneAnalysis.mood}`);
// //       return;
// //     }

// //     TerminalLogger.success('COLOROVERLAY', `Updating overlay to mood: ${sceneAnalysis.mood}`);

// //     const primaryColor = rgbToThreeColor(colorMapping.primary);
// //     const secondaryColor = rgbToThreeColor(colorMapping.secondary);

// //     const intensityFactor = (sceneAnalysis.intensity / 10) * colorMapping.intensity_multiplier;
// //     const blendFactor = Math.min(1, intensityFactor);

// //     const targetR = primaryColor[0] * (1 - blendFactor) + secondaryColor[0] * blendFactor;
// //     const targetG = primaryColor[1] * (1 - blendFactor) + secondaryColor[1] * blendFactor;
// //     const targetB = primaryColor[2] * (1 - blendFactor) + secondaryColor[2] * blendFactor;

// //     // Keep colors vibrant
// //     const brightnessFactor = 0.8;
    
// //     targetColorRef.current.setRGB(
// //       targetR * brightnessFactor,
// //       targetG * brightnessFactor,
// //       targetB * brightnessFactor
// //     );

// //     TerminalLogger.info('COLOROVERLAY', `Target RGB: ${targetR.toFixed(2)}, ${targetG.toFixed(2)}, ${targetB.toFixed(2)}`);
// //   }, [sceneAnalysis]);

// //   useFrame(() => {
// //     currentColorRef.current.lerp(targetColorRef.current, transitionSpeed);
    
// //     if (meshRef.current) {
// //       meshRef.current.material.color.copy(currentColorRef.current);
// //     }
// //   });

// //   return (
// //     <mesh 
// //       ref={meshRef}
// //       position={[0, 0, -0.5]} 
// //       // Large plane that fills your vision
// //       scale={[100, 100, 1]}
// //     >
// //       <planeGeometry args={[1, 1]} />
// //       <meshBasicMaterial 
// //         color={currentColorRef.current}
// //         transparent 
// //         opacity={0.15} // Subtle overlay - adjust this value
// //         depthWrite={false} // Don't block other objects
// //       />
// //     </mesh>
// //   );
// // }

// import { useEffect, useRef } from 'react';
// import { Color, DoubleSide } from 'three';
// import { useFrame } from '@react-three/fiber';
// import { SceneAnalysis } from '../types/SceneAnalysis';
// import { moodColorMappings, rgbToThreeColor } from '../utils/colorMappings';
// import { TerminalLogger } from '../utils/terminalLogger';

// interface ColorOverlayProps {
//   sceneAnalysis: SceneAnalysis | null;
// }

// export function ColorOverlay({ sceneAnalysis }: ColorOverlayProps) {
//   const meshRef = useRef<any>(null);
//   const currentColorRef = useRef(new Color(0.5, 0.5, 0.5)); // Start neutral gray
//   const targetColorRef = useRef(new Color(0.5, 0.5, 0.5));
//   const transitionSpeed = 0.02; // Smooth transitions

//   useEffect(() => {
//     if (!sceneAnalysis) {
//       TerminalLogger.info('COLOROVERLAY', 'No scene analysis, using neutral gray');
//       targetColorRef.current.setRGB(0.5, 0.5, 0.5);
//       return;
//     }

//     const colorMapping = moodColorMappings[sceneAnalysis.mood];
//     if (!colorMapping) {
//       TerminalLogger.warn('COLOROVERLAY', `No color mapping for mood: ${sceneAnalysis.mood}`);
//       return;
//     }

//     TerminalLogger.success('COLOROVERLAY', `Updating to mood: ${sceneAnalysis.mood}, intensity: ${sceneAnalysis.intensity}`);

//     const primaryColor = rgbToThreeColor(colorMapping.primary);
//     const secondaryColor = rgbToThreeColor(colorMapping.secondary);

//     // Blend colors based on intensity
//     const intensityFactor = (sceneAnalysis.intensity / 10) * colorMapping.intensity_multiplier;
//     const blendFactor = Math.min(1, intensityFactor);

//     const targetR = primaryColor[0] * (1 - blendFactor) + secondaryColor[0] * blendFactor;
//     const targetG = primaryColor[1] * (1 - blendFactor) + secondaryColor[1] * blendFactor;
//     const targetB = primaryColor[2] * (1 - blendFactor) + secondaryColor[2] * blendFactor;

//     targetColorRef.current.setRGB(targetR, targetG, targetB);

//     TerminalLogger.info('COLOROVERLAY', `Target color: R:${targetR.toFixed(2)} G:${targetG.toFixed(2)} B:${targetB.toFixed(2)}`);
//   }, [sceneAnalysis]);

//   useFrame(() => {
//     // Smoothly transition to target color
//     currentColorRef.current.lerp(targetColorRef.current, transitionSpeed);
    
//     // Update mesh material color
//     if (meshRef.current && meshRef.current.material) {
//       meshRef.current.material.color.copy(currentColorRef.current);
//     }
//   });

//   return (
//     <mesh 
//       ref={meshRef}
//       position={[0, 0, -4]} // 1.5m in front, close enough to be visible
//       rotation={[0, 0, 0]}
//     >
//       <planeGeometry args={[10, 10]} /> {/* Large 10x10m plane */}
//       <meshBasicMaterial 
//         color={currentColorRef.current}
//         transparent 
//         opacity={0.25} // 25% opacity - noticeable but not overwhelming
//         side={DoubleSide} // Render both sides
//         depthWrite={false} // Don't block objects behind it
//       />
//     </mesh>
//   );
// }

import { useEffect, useRef } from 'react';
import { Color, DoubleSide } from 'three';
import { useFrame } from '@react-three/fiber';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { moodColorMappings, rgbToThreeColor } from '../utils/colorMappings';
import { TerminalLogger } from '../utils/terminalLogger';

interface ColorOverlayProps {
  sceneAnalysis: SceneAnalysis | null;
}

export function ColorOverlay({ sceneAnalysis }: ColorOverlayProps) {
  const meshRef = useRef<any>(null);
  const currentColorRef = useRef(new Color(0.5, 0.5, 0.5)); // Start neutral gray
  const targetColorRef = useRef(new Color(0.5, 0.5, 0.5));
  const transitionSpeed = 0.02; // Smooth transitions

  useEffect(() => {
    if (!sceneAnalysis) {
      TerminalLogger.info('COLOROVERLAY', 'No scene analysis, using neutral gray');
      targetColorRef.current.setRGB(0.5, 0.5, 0.5);
      return;
    }

    const colorMapping = moodColorMappings[sceneAnalysis.mood];
    if (!colorMapping) {
      TerminalLogger.warn('COLOROVERLAY', `No color mapping for mood: ${sceneAnalysis.mood}`);
      return;
    }

    TerminalLogger.success('COLOROVERLAY', `Updating to mood: ${sceneAnalysis.mood}, intensity: ${sceneAnalysis.intensity}`);

    const primaryColor = rgbToThreeColor(colorMapping.primary);
    const secondaryColor = rgbToThreeColor(colorMapping.secondary);

    // Blend colors based on intensity
    const intensityFactor = (sceneAnalysis.intensity / 10) * colorMapping.intensity_multiplier;
    const blendFactor = Math.min(1, intensityFactor);

    const targetR = primaryColor[0] * (1 - blendFactor) + secondaryColor[0] * blendFactor;
    const targetG = primaryColor[1] * (1 - blendFactor) + secondaryColor[1] * blendFactor;
    const targetB = primaryColor[2] * (1 - blendFactor) + secondaryColor[2] * blendFactor;

    targetColorRef.current.setRGB(targetR, targetG, targetB);

    TerminalLogger.info('COLOROVERLAY', `Target color: R:${targetR.toFixed(2)} G:${targetG.toFixed(2)} B:${targetB.toFixed(2)}`);
  }, [sceneAnalysis]);

  useFrame(() => {
    // Smoothly transition to target color
    currentColorRef.current.lerp(targetColorRef.current, transitionSpeed);
    
    // Update mesh material color
    if (meshRef.current && meshRef.current.material) {
      meshRef.current.material.color.copy(currentColorRef.current);
    }
  });

  return (
    <mesh 
      ref={meshRef}
      position={[0, 0, -4]} // Positioned at -4 as user preferred
      rotation={[0, 0, 0]}
    >
      <planeGeometry args={[10, 10]} /> {/* Large 10x10m plane */}
      <meshBasicMaterial 
        color={currentColorRef.current}
        transparent 
        opacity={0.25} // 25% opacity - noticeable but not overwhelming
        side={DoubleSide} // Render both sides
        depthWrite={false} // Don't block objects behind it
      />
    </mesh>
  );
}