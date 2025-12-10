import { useEffect, Suspense } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { DebugLogger } from '../services/DebugLogger';
import { TerminalLogger } from '../utils/terminalLogger';

interface MoodModelsProps {
  sceneAnalysis: SceneAnalysis | null;
}

export function MoodModels({ sceneAnalysis }: MoodModelsProps) {
  if (!sceneAnalysis) {
    TerminalLogger.info('MoodModels', 'No scene analysis yet, waiting...');
    return null;
  }

  const mood = sceneAnalysis.mood;
  const modelPath = `/assets/models/${mood}/scene.glb`;

  TerminalLogger.info('MoodModels', `🎭 Loading ${mood} scene`);
  TerminalLogger.info('MoodModels', `📁 Path: ${modelPath}`);

  return (
    <Suspense fallback={null}>
      <MoodScene path={modelPath} mood={mood} />
    </Suspense>
  );
}

function MoodScene({ path, mood }: { path: string; mood: string }) {
  TerminalLogger.info('MoodModels', `🔄 Loading: ${path}`);

  const { scene } = useGLTF(path);

  useEffect(() => {
    if (scene) {
      // Calculate bounding box to understand scene size/position
      const box = new THREE.Box3().setFromObject(scene);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      DebugLogger.success('MoodModels', `Scene loaded for mood: ${mood}`);
      TerminalLogger.success('MoodModels', `✅ Scene rendered: ${mood} (${path})`);
      TerminalLogger.info('MoodModels', `📦 Scene has ${scene.children.length} children`);
      TerminalLogger.info('MoodModels', `📐 Bounding box size: x=${size.x.toFixed(2)}, y=${size.y.toFixed(2)}, z=${size.z.toFixed(2)}`);
      TerminalLogger.info('MoodModels', `📍 Bounding box center: x=${center.x.toFixed(2)}, y=${center.y.toFixed(2)}, z=${center.z.toFixed(2)}`);

      console.log('🎨 Loaded scene object:', scene);
      console.log('🎨 Scene position:', scene.position);
      console.log('🎨 Scene scale:', scene.scale);
      console.log('🎨 Scene children:', scene.children);
      console.log('📐 Bounding box:', { size, center });
    } else {
      TerminalLogger.error('MoodModels', '❌ Scene is null after loading');
    }
  }, [mood, path, scene]);

  if (!scene) {
    TerminalLogger.error('MoodModels', `❌ Scene is null for path: ${path}`);
    return null;
  }

  // Position the scene slightly to the side and up to avoid blocking the reading area
  // Peaceful: [10, -5, -65]
  // Mysterious: [-10, 0, -15]
  // Tense: [0, 10, 0]

  let position: [number, number, number] = [10, -5, -65]; // default peaceful

  if (mood === 'mysterious') {
    position = [-10, 0, -15];
  } else if (mood === 'tense') {
    position = [0, 10, 0];
  }

  return <primitive object={scene.clone()} position={position} />;
}
