// // // // import { useState, useEffect, useRef } from 'react';
// // // // import { Canvas } from '@react-three/fiber';
// // // // import { XR, XRButton, createXRStore } from '@react-three/xr';
// // // // import { Fog } from 'three';
// // // // import { BackgroundAtmosphere } from './BackgroundAtmosphere';
// // // // // import { ParticleEffects } from './ParticleEffects';
// // // // import { CameraCapture } from './CameraCapture';
// // // // import { StatusPanel } from './StatusPanel';
// // // // import { DebugPanel } from './DebugPanel';
// // // // import { VibeHUD } from './VibeHUD';
// // // // import { AudioController } from '../services/AudioController';
// // // // import { SceneAnalysis } from '../types/SceneAnalysis';
// // // // import { DebugLogger } from '../services/DebugLogger';
// // // // import { TerminalLogger } from '../utils/terminalLogger';

// // // // interface ARSceneProps {
// // // //   apiKey: string;
// // // // }

// // // // const store = createXRStore({
// // // //   foveation: 0,
// // // //   frameRate: 90,
// // // // });

// // // // export function ARScene({ apiKey }: ARSceneProps) {
// // // //   TerminalLogger.info('ARSCENE.TSX', 'Component mounted/rendered');
// // // //   TerminalLogger.info('ARSCENE.TSX', `Received apiKey: ${apiKey.substring(0, 20)}...`);

// // // //   const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);
// // // //   const [isStatusVisible, setIsStatusVisible] = useState(true);
// // // //   const [isDebugVisible, setIsDebugVisible] = useState(false);
// // // //   const audioControllerRef = useRef<AudioController>(new AudioController());
// // // //   const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

// // // //   TerminalLogger.info('ARSCENE.TSX', `State initialized - isStatusVisible: ${isStatusVisible}, isDebugVisible: ${isDebugVisible}`);

// // // //   useEffect(() => {
// // // //     TerminalLogger.success('ARSCENE.TSX', 'useEffect - initialization');
// // // //     DebugLogger.success('ARScene', 'AR Reading Enhancement initialized');
// // // //     DebugLogger.info('ARScene', `API Key: ${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}`);
// // // //     DebugLogger.info('ARScene', 'XR store created and ready');
// // // //   }, [apiKey]);

// // // //   useEffect(() => {
// // // //     TerminalLogger.info('ARSCENE.TSX', 'useEffect - scene analysis changed');
// // // //     // Update audio when scene analysis changes
// // // //     if (sceneAnalysis && audioControllerRef.current) {
// // // //       TerminalLogger.info('ARSCENE.TSX', `Updating audio for scene: ${sceneAnalysis.mood}`);
// // // //       DebugLogger.info('ARScene', 'Triggering audio update based on new scene analysis');
// // // //       audioControllerRef.current.playAmbient(sceneAnalysis);
// // // //     }
// // // //   }, [sceneAnalysis]);

// // // //   const handleAnalysis = (analysis: SceneAnalysis) => {
// // // //     TerminalLogger.success('ARSCENE.TSX', 'handleAnalysis called', analysis);
// // // //     DebugLogger.success(
// // // //       'ARScene',
// // // //       `Scene updated: ${analysis.mood}/${analysis.setting}/${analysis.weather} @ ${analysis.time_of_day}`
// // // //     );
// // // //     if (analysis.detected_text_snippet && analysis.detected_text_snippet !== 'Unable to detect text') {
// // // //       DebugLogger.info('ARScene', `Detected: "${analysis.detected_text_snippet.substring(0, 60)}..."`);
// // // //     }
// // // //     setSceneAnalysis(analysis);
// // // //   };

// // // //   const handleRefresh = () => {
// // // //     TerminalLogger.info('ARSCENE.TSX', 'handleRefresh called');
// // // //     DebugLogger.info('ARScene', 'User requested manual refresh');
// // // //     if (cameraCaptureRef.current) {
// // // //       TerminalLogger.info('ARSCENE.TSX', 'Triggering manual capture');
// // // //       cameraCaptureRef.current.triggerManualCapture();
// // // //     } else {
// // // //       TerminalLogger.warn('ARSCENE.TSX', 'Camera capture ref not ready');
// // // //       DebugLogger.warn('ARScene', 'Camera capture not ready for manual refresh');
// // // //     }
// // // //   };

// // // //   TerminalLogger.info('ARSCENE.TSX', `About to render - StatusPanel visible: ${isStatusVisible}, DebugPanel visible: ${isDebugVisible}`);
// // // //   TerminalLogger.info('ARSCENE.TSX', 'Rendering Enter VR button, VibeHUD, StatusPanel, DebugPanel');

// // // //   return (
// // // //     <>
// // // //       <XRButton store={store} />

// // // //       <Canvas
// // // //         style={{
// // // //           position: 'absolute',
// // // //           top: 0,
// // // //           left: 0,
// // // //           width: '100%',
// // // //           height: '100%',
// // // //         }}
// // // //       >
// // // //         <XR store={store}>
// // // //           <BackgroundAtmosphere sceneAnalysis={sceneAnalysis} />
// // // //           <ambientLight intensity={0.5} />
// // // //           <mesh>
// // // //             <boxGeometry args={[0.1, 0.1, 0.1]} />
// // // //             <meshStandardMaterial color="hotpink" />
// // // //           </mesh>
// // // //         </XR>
// // // //       </Canvas>

// // // //       <CameraCapture
// // // //         ref={cameraCaptureRef}
// // // //         apiKey={apiKey}
// // // //         onAnalysis={handleAnalysis}
// // // //         captureInterval={30000}
// // // //       />
// // // //       <VibeHUD sceneAnalysis={sceneAnalysis} />
// // // //       <StatusPanel
// // // //         sceneAnalysis={sceneAnalysis}
// // // //         isVisible={isStatusVisible}
// // // //         onToggle={() => {
// // // //           TerminalLogger.info('ARSCENE.TSX', `StatusPanel toggled to: ${!isStatusVisible}`);
// // // //           setIsStatusVisible(!isStatusVisible);
// // // //         }}
// // // //         onRefresh={handleRefresh}
// // // //       />
// // // //       <DebugPanel
// // // //         isVisible={isDebugVisible}
// // // //         onToggle={() => {
// // // //           TerminalLogger.info('ARSCENE.TSX', `DebugPanel toggled to: ${!isDebugVisible}`);
// // // //           setIsDebugVisible(!isDebugVisible);
// // // //         }}
// // // //       />
// // // //     </>
// // // //   );
// // // // }
// // // import { useState, useEffect, useRef } from 'react';
// // // import { Canvas } from '@react-three/fiber';
// // // import { XR, XRButton, createXRStore } from '@react-three/xr';
// // // import { Text } from '@react-three/drei';
// // // import { BackgroundAtmosphere } from './BackgroundAtmosphere';
// // // import { CameraCapture } from './CameraCapture';
// // // import { AudioController } from '../services/AudioController';
// // // import { SceneAnalysis } from '../types/SceneAnalysis';
// // // import { DebugLogger } from '../services/DebugLogger';
// // // import { TerminalLogger } from '../utils/terminalLogger';

// // // interface ARSceneProps {
// // //   apiKey: string;
// // // }

// // // const store = createXRStore({
// // //   foveation: 0,
// // //   frameRate: 90,
// // // });

// // // // NEW: Three.js HUD component that works in VR
// // // function VRHud({ sceneAnalysis }: { sceneAnalysis: SceneAnalysis | null }) {
// // //   // ===== HUD POSITIONING =====
// // //   // Adjust these values to move the HUD around:
// // //   // X: negative = left, positive = right (-1.5 to 1.5)
// // //   // Y: negative = down, positive = up (-1 to 1)
// // //   // Z: negative = forward, positive = backward (-2 to 0)
  
// // //   // PRESETS:
// // //   // Upper-left: [-0.8, 0.4, -1.2]
// // //   // Upper-right: [0.8, 0.4, -1.2]
// // //   // Center-top: [0, 0.5, -1.5]
// // //   // Lower-left: [-0.9, -0.3, -1.2]
// // //   // Far corner (less obtrusive): [-1.2, 0.5, -1.8]
  
// // //   const hudPosition: [number, number, number] = [-0.8, 0.4, -1.2]; // Current: upper-left

// // //   // Mood color mappings for prettier display
// // //   const moodColors: Record<string, string> = {
// // //     tense: '#ff4500',
// // //     peaceful: '#90ee90',
// // //     mysterious: '#9370db',
// // //     adventurous: '#ffa500',
// // //     romantic: '#ff69b4',
// // //     dark: '#696969',
// // //     whimsical: '#87ceeb',
// // //   };

// // //   if (!sceneAnalysis) {
// // //     return (
// // //       <group position={hudPosition}>
// // //         {/* Background panel */}
// // //         <mesh position={[0, 0, -0.01]}>
// // //           <planeGeometry args={[0.35, 0.12]} />
// // //           <meshBasicMaterial color="#000000" transparent opacity={0.7} />
// // //         </mesh>

// // //         {/* Border glow */}
// // //         <mesh position={[0, 0, -0.005]}>
// // //           <planeGeometry args={[0.36, 0.13]} />
// // //           <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
// // //         </mesh>

// // //         <Text
// // //           fontSize={0.05}
// // //           color="#ffffff"
// // //           anchorX="center"
// // //           anchorY="middle"
// // //           outlineWidth={0.003}
// // //           outlineColor="black"
// // //         >
// // //           📖 Analyzing...
// // //         </Text>
// // //       </group>
// // //     );
// // //   }

// // //   const moodColor = moodColors[sceneAnalysis.mood] || '#ffffff';

// // //   return (
// // //     <group position={hudPosition}>
// // //       {/* Background panel - dark with transparency */}
// // //       <mesh position={[0, 0, -0.01]}>
// // //         <planeGeometry args={[0.4, 0.3]} />
// // //         <meshBasicMaterial color="#000000" transparent opacity={0.75} />
// // //       </mesh>

// // //       {/* Colored border based on mood */}
// // //       <mesh position={[0, 0, -0.005]}>
// // //         <planeGeometry args={[0.41, 0.31]} />
// // //         <meshBasicMaterial color={moodColor} transparent opacity={0.5} />
// // //       </mesh>

// // //       {/* "CURRENT VIBE" label at top */}
// // //       <Text
// // //         position={[0, 0.12, 0]}
// // //         fontSize={0.025}
// // //         color="rgba(255, 255, 255, 0.7)"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.002}
// // //         outlineColor="black"
// // //         letterSpacing={0.05}
// // //       >
// // //         CURRENT VIBE
// // //       </Text>

// // //       {/* Main mood text - LARGE and colorful */}
// // //       <Text
// // //         position={[0, 0.05, 0]}
// // //         fontSize={0.08}
// // //         color={moodColor}
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.006}
// // //         outlineColor="black"
// // //         fontWeight="bold"
// // //       >
// // //         {sceneAnalysis.mood.toUpperCase()}
// // //       </Text>

// // //       {/* Divider line */}
// // //       <mesh position={[0, -0.02, 0]}>
// // //         <planeGeometry args={[0.32, 0.003]} />
// // //         <meshBasicMaterial color={moodColor} transparent opacity={0.6} />
// // //       </mesh>

// // //       {/* Setting emoji + text */}
// // //       <Text
// // //         position={[0, -0.05, 0]}
// // //         fontSize={0.035}
// // //         color="rgba(255, 255, 255, 0.95)"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.002}
// // //         outlineColor="black"
// // //       >
// // //         🏞️ {sceneAnalysis.setting}
// // //       </Text>

// // //       {/* Time of day */}
// // //       <Text
// // //         position={[0, -0.09, 0]}
// // //         fontSize={0.03}
// // //         color="rgba(255, 255, 255, 0.85)"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.002}
// // //         outlineColor="black"
// // //       >
// // //         🕐 {sceneAnalysis.time_of_day}
// // //       </Text>

// // //       {/* Weather (only if not "none") */}
// // //       {sceneAnalysis.weather !== 'none' && (
// // //         <Text
// // //           position={[0, -0.12, 0]}
// // //           fontSize={0.03}
// // //           color="rgba(255, 255, 255, 0.85)"
// // //           anchorX="center"
// // //           anchorY="middle"
// // //           outlineWidth={0.002}
// // //           outlineColor="black"
// // //         >
// // //           🌤️ {sceneAnalysis.weather}
// // //         </Text>
// // //       )}

// // //       {/* Intensity label */}
// // //       <Text
// // //         position={[-0.15, -0.17, 0]}
// // //         fontSize={0.025}
// // //         color="rgba(255, 255, 255, 0.7)"
// // //         anchorX="left"
// // //         anchorY="middle"
// // //         outlineWidth={0.002}
// // //         outlineColor="black"
// // //       >
// // //         INTENSITY
// // //       </Text>

// // //       {/* Intensity bar background - sleek */}
// // //       <mesh position={[0.03, -0.17, 0]}>
// // //         <planeGeometry args={[0.25, 0.015]} />
// // //         <meshBasicMaterial color="#333333" transparent opacity={0.8} />
// // //       </mesh>

// // //       {/* Intensity bar fill - colored */}
// // //       <mesh position={[-0.095 + (sceneAnalysis.intensity / 10) * 0.125, -0.17, 0.001]}>
// // //         <planeGeometry args={[(sceneAnalysis.intensity / 10) * 0.25, 0.015]} />
// // //         <meshBasicMaterial color={moodColor} transparent opacity={0.95} />
// // //       </mesh>

// // //       {/* Intensity number */}
// // //       <Text
// // //         position={[0.17, -0.17, 0]}
// // //         fontSize={0.025}
// // //         color="white"
// // //         anchorX="right"
// // //         anchorY="middle"
// // //         outlineWidth={0.002}
// // //         outlineColor="black"
// // //       >
// // //         {sceneAnalysis.intensity}/10
// // //       </Text>
// // //     </group>
// // //   );
// // // }

// // // export function ARScene({ apiKey }: ARSceneProps) {
// // //   TerminalLogger.info('ARSCENE.TSX', 'Component mounted/rendered');

// // //   const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);
// // //   const audioControllerRef = useRef<AudioController>(new AudioController());
// // //   const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

// // //   useEffect(() => {
// // //     TerminalLogger.success('ARSCENE.TSX', 'useEffect - initialization');
// // //     DebugLogger.success('ARScene', 'AR Reading Enhancement initialized');
// // //   }, [apiKey]);

// // //   useEffect(() => {
// // //     // Update audio when scene analysis changes
// // //     if (sceneAnalysis && audioControllerRef.current) {
// // //       TerminalLogger.info('ARSCENE.TSX', `Updating audio for scene: ${sceneAnalysis.mood}`);
// // //       audioControllerRef.current.playAmbient(sceneAnalysis);
// // //     }
// // //   }, [sceneAnalysis]);

// // //   const handleAnalysis = (analysis: SceneAnalysis) => {
// // //     TerminalLogger.success('ARSCENE.TSX', 'handleAnalysis called', analysis);
// // //     DebugLogger.success(
// // //       'ARScene',
// // //       `Scene updated: ${analysis.mood}/${analysis.setting}/${analysis.weather}`
// // //     );
// // //     setSceneAnalysis(analysis);
// // //   };

// // //   return (
// // //     <>
// // //       <XRButton store={store} />

// // //       <Canvas
// // //         style={{
// // //           position: 'absolute',
// // //           top: 0,
// // //           left: 0,
// // //           width: '100%',
// // //           height: '100%',
// // //         }}
// // //       >
// // //         <XR store={store}>
// // //           <BackgroundAtmosphere sceneAnalysis={sceneAnalysis} />
          
// // //           {/* Ambient light for visibility */}
// // //           <ambientLight intensity={0.8} />
          
// // //           {/* Test box - now positioned 2 meters in front of user at eye level */}
// // //           <mesh position={[0, 0, -2]}>
// // //             <boxGeometry args={[0.2, 0.2, 0.2]} />
// // //             <meshStandardMaterial color="hotpink" />
// // //           </mesh>

// // //           {/* VR HUD - positioned in front of user, slightly above center */}
// // //           <VRHud sceneAnalysis={sceneAnalysis} />

// // //           {/* Optional: Grid floor for reference */}
// // //           <gridHelper args={[10, 10]} position={[0, -1, 0]} />
// // //         </XR>
// // //       </Canvas>

// // //       {/* Camera capture still works outside Canvas */}
// // //       <CameraCapture
// // //         ref={cameraCaptureRef}
// // //         apiKey={apiKey}
// // //         onAnalysis={handleAnalysis}
// // //         captureInterval={30000}
// // //       />
// // //     </>
// // //   );
// // // }

// // // import { useState, useEffect, useRef } from 'react';
// // // import { Canvas } from '@react-three/fiber';
// // // import { XR, XRButton, createXRStore } from '@react-three/xr';
// // // import { Text } from '@react-three/drei';
// // // import { CameraCapture } from './CameraCapture';
// // // import { AudioController } from '../services/AudioController';
// // // import { SceneAnalysis } from '../types/SceneAnalysis';
// // // import { DebugLogger } from '../services/DebugLogger';
// // // import { TerminalLogger } from '../utils/terminalLogger';

// // // interface ARSceneProps {
// // //   apiKey: string;
// // // }

// // // const store = createXRStore({
// // //   foveation: 0,
// // //   frameRate: 90,
// // // });

// // // // MINIMAL HUD - just text, no fancy stuff
// // // function MinimalHUD({ sceneAnalysis }: { sceneAnalysis: SceneAnalysis | null }) {
// // //   const hudPosition: [number, number, number] = [-0.8, 0.4, -1.2];

// // //   if (!sceneAnalysis) {
// // //     return (
// // //       <Text
// // //         position={hudPosition}
// // //         fontSize={0.06}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.004}
// // //         outlineColor="black"
// // //       >
// // //         Analyzing...
// // //       </Text>
// // //     );
// // //   }

// // //   return (
// // //     <group position={hudPosition}>
// // //       <Text
// // //         position={[0, 0.05, 0]}
// // //         fontSize={0.08}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.006}
// // //         outlineColor="black"
// // //       >
// // //         {sceneAnalysis.mood.toUpperCase()}
// // //       </Text>
      
// // //       <Text
// // //         position={[0, -0.02, 0]}
// // //         fontSize={0.04}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.003}
// // //         outlineColor="black"
// // //       >
// // //         {sceneAnalysis.setting} • {sceneAnalysis.time_of_day}
// // //       </Text>

// // //       <Text
// // //         position={[0, -0.06, 0]}
// // //         fontSize={0.03}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.002}
// // //         outlineColor="black"
// // //       >
// // //         Intensity: {sceneAnalysis.intensity}/10
// // //       </Text>
// // //     </group>
// // //   );
// // // }

// // // export function ARScene({ apiKey }: ARSceneProps) {
// // //   TerminalLogger.info('ARSCENE.TSX', 'Minimal version - Component mounted');

// // //   const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);
// // //   const audioControllerRef = useRef<AudioController>(new AudioController());
// // //   const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

// // //   useEffect(() => {
// // //     DebugLogger.success('ARScene', 'AR Reading Enhancement initialized (MINIMAL MODE)');
// // //   }, [apiKey]);

// // //   useEffect(() => {
// // //     // Update audio when scene analysis changes
// // //     if (sceneAnalysis && audioControllerRef.current) {
// // //       TerminalLogger.info('ARSCENE.TSX', `Updating audio for scene: ${sceneAnalysis.mood}`);
// // //       audioControllerRef.current.playAmbient(sceneAnalysis);
// // //     }
// // //   }, [sceneAnalysis]);

// // //   const handleAnalysis = (analysis: SceneAnalysis) => {
// // //     TerminalLogger.success('ARSCENE.TSX', 'handleAnalysis called', analysis);
// // //     setSceneAnalysis(analysis);
// // //   };

// // //   return (
// // //     <>
// // //       <XRButton store={store} />

// // //       <Canvas
// // //         style={{
// // //           position: 'absolute',
// // //           top: 0,
// // //           left: 0,
// // //           width: '100%',
// // //           height: '100%',
// // //         }}
// // //         // Make sure passthrough is crystal clear
// // //         gl={{ alpha: true }}
// // //       >
// // //         <XR store={store}>
// // //           {/* ===== STEP 1: JUST AMBIENT LIGHT + HUD ===== */}
// // //           <ambientLight intensity={1} />
          
// // //           {/* Minimal HUD */}
// // //           <MinimalHUD sceneAnalysis={sceneAnalysis} />

// // //           {/* ===== UNCOMMENT THESE ONE AT A TIME TO DEBUG ===== */}
          
// // //           {/* STEP 2: Add test box to verify positioning */}
// // //           {/* <mesh position={[0, 0, -2]}>
// // //             <boxGeometry args={[0.1, 0.1, 0.1]} />
// // //             <meshStandardMaterial color="hotpink" />
// // //           </mesh> */}

// // //           {/* STEP 3: Add background atmosphere */}
// // //           {/* <BackgroundAtmosphere sceneAnalysis={sceneAnalysis} /> */}

// // //           {/* STEP 4: Add grid for spatial reference */}
// // //           {/* <gridHelper args={[10, 10]} position={[0, -1, 0]} /> */}
// // //         </XR>
// // //       </Canvas>

// // //       {/* Camera capture still works outside Canvas */}
// // //       <CameraCapture
// // //         ref={cameraCaptureRef}
// // //         apiKey={apiKey}
// // //         onAnalysis={handleAnalysis}
// // //         captureInterval={30000}
// // //       />
// // //     </>
// // //   );
// // // }
// // // import { useState, useEffect, useRef } from 'react';
// // // import { Canvas } from '@react-three/fiber';
// // // import { XR, createXRStore } from '@react-three/xr';
// // // import { Text } from '@react-three/drei';
// // // import { CameraCapture } from './CameraCapture';
// // // import { AudioController } from '../services/AudioController';
// // // import { SceneAnalysis } from '../types/SceneAnalysis';
// // // import { DebugLogger } from '../services/DebugLogger';
// // // import { TerminalLogger } from '../utils/terminalLogger';
// // // import { MoodFog } from './MoodFog';

// // // interface ARSceneProps {
// // //   apiKey: string;
// // // }

// // // const store = createXRStore();

// // // // MINIMAL HUD - just text, no fancy stuff
// // // function MinimalHUD({ sceneAnalysis }: { sceneAnalysis: SceneAnalysis | null }) {
// // //   const hudPosition: [number, number, number] = [-0.8, 0.4, -1.2];

// // //   if (!sceneAnalysis) {
// // //     return (
// // //       <Text
// // //         position={hudPosition}
// // //         fontSize={0.06}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.004}
// // //         outlineColor="black"
// // //       >
// // //         Analyzing...
// // //       </Text>
// // //     );
// // //   }

// // //   return (
// // //     <group position={hudPosition}>
// // //       <Text
// // //         position={[0, 0.05, 0]}
// // //         fontSize={0.08}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.006}
// // //         outlineColor="black"
// // //       >
// // //         {sceneAnalysis.mood.toUpperCase()}
// // //       </Text>
      
// // //       <Text
// // //         position={[0, -0.02, 0]}
// // //         fontSize={0.04}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.003}
// // //         outlineColor="black"
// // //       >
// // //         {sceneAnalysis.setting} • {sceneAnalysis.time_of_day}
// // //       </Text>

// // //       <Text
// // //         position={[0, -0.06, 0]}
// // //         fontSize={0.03}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.002}
// // //         outlineColor="black"
// // //       >
// // //         Intensity: {sceneAnalysis.intensity}/10
// // //       </Text>
// // //     </group>
// // //   );
// // // }

// // // export function ARScene({ apiKey }: ARSceneProps) {
// // //   TerminalLogger.info('ARSCENE.TSX', 'Minimal version - Component mounted');

// // //   const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);
// // //   const audioControllerRef = useRef<AudioController>(new AudioController());
// // //   const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

// // //   useEffect(() => {
// // //     DebugLogger.success('ARScene', 'AR Reading Enhancement initialized (WITH FOG)');
// // //   }, [apiKey]);

// // //   useEffect(() => {
// // //     if (sceneAnalysis && audioControllerRef.current) {
// // //       TerminalLogger.info('ARSCENE.TSX', `Updating audio for scene: ${sceneAnalysis.mood}`);
// // //       audioControllerRef.current.playAmbient(sceneAnalysis);
// // //     }
// // //   }, [sceneAnalysis]);

// // //   const handleAnalysis = (analysis: SceneAnalysis) => {
// // //     TerminalLogger.success('ARSCENE.TSX', 'handleAnalysis called', analysis);
// // //     setSceneAnalysis(analysis);
// // //   };

// // //   return (
// // //     <>
// // //       <button
// // //         onClick={() => store.enterAR()}
// // //         style={{
// // //           position: 'fixed',
// // //           bottom: '20px',
// // //           left: '50%',
// // //           transform: 'translateX(-50%)',
// // //           padding: '12px 24px',
// // //           fontSize: '16px',
// // //           backgroundColor: '#667eea',
// // //           color: 'white',
// // //           border: 'none',
// // //           borderRadius: '8px',
// // //           cursor: 'pointer',
// // //           zIndex: 1000,
// // //         }}
// // //       >
// // //         Enter VR
// // //       </button>

// // //       <Canvas
// // //         style={{
// // //           position: 'absolute',
// // //           top: 0,
// // //           left: 0,
// // //           width: '100%',
// // //           height: '100%',
// // //         }}
// // //         gl={{ alpha: true }}
// // //       >
// // //         <XR store={store}>
// // //           <ambientLight intensity={1} />
          
// // //           <MinimalHUD sceneAnalysis={sceneAnalysis} />

// // //           <MoodFog sceneAnalysis={sceneAnalysis} />

// // //           {/* Test boxes at different distances to see fog effect */}
// // //           <mesh position={[0, 0, -5]}>
// // //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// // //             <meshStandardMaterial color="white" />
// // //           </mesh>

// // //           <mesh position={[0.5, 0, -8]}>
// // //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// // //             <meshStandardMaterial color="white" />
// // //           </mesh>

// // //           <mesh position={[-0.5, 0, -10]}>
// // //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// // //             <meshStandardMaterial color="white" />
// // //           </mesh>
// // //         </XR>
// // //       </Canvas>

// // //       <CameraCapture
// // //         ref={cameraCaptureRef}
// // //         apiKey={apiKey}
// // //         onAnalysis={handleAnalysis}
// // //         captureInterval={30000}
// // //       />
// // //     </>
// // //   );
// // // }

// // // import { useState, useEffect, useRef } from 'react';
// // // import { Canvas } from '@react-three/fiber';
// // // import { XR, createXRStore } from '@react-three/xr';
// // // import { Text } from '@react-three/drei';
// // // import { CameraCapture } from './CameraCapture';
// // // import { AudioController } from '../services/AudioController';
// // // import { SceneAnalysis } from '../types/SceneAnalysis';
// // // import { DebugLogger } from '../services/DebugLogger';
// // // import { TerminalLogger } from '../utils/terminalLogger';
// // // import { ColorOverlay } from './ColorOverlay';

// // // interface ARSceneProps {
// // //   apiKey: string;
// // // }

// // // const store = createXRStore();

// // // // MINIMAL HUD - just text, no fancy stuff
// // // function MinimalHUD({ sceneAnalysis }: { sceneAnalysis: SceneAnalysis | null }) {
// // //   const hudPosition: [number, number, number] = [-0.8, 0.4, -1.2];

// // //   if (!sceneAnalysis) {
// // //     return (
// // //       <Text
// // //         position={hudPosition}
// // //         fontSize={0.06}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.004}
// // //         outlineColor="black"
// // //       >
// // //         Analyzing...
// // //       </Text>
// // //     );
// // //   }

// // //   return (
// // //     <group position={hudPosition}>
// // //       <Text
// // //         position={[0, 0.05, 0]}
// // //         fontSize={0.08}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.006}
// // //         outlineColor="black"
// // //       >
// // //         {sceneAnalysis.mood.toUpperCase()}
// // //       </Text>
      
// // //       <Text
// // //         position={[0, -0.02, 0]}
// // //         fontSize={0.04}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.003}
// // //         outlineColor="black"
// // //       >
// // //         {sceneAnalysis.setting} • {sceneAnalysis.time_of_day}
// // //       </Text>

// // //       <Text
// // //         position={[0, -0.06, 0]}
// // //         fontSize={0.03}
// // //         color="white"
// // //         anchorX="center"
// // //         anchorY="middle"
// // //         outlineWidth={0.002}
// // //         outlineColor="black"
// // //       >
// // //         Intensity: {sceneAnalysis.intensity}/10
// // //       </Text>
// // //     </group>
// // //   );
// // // }

// // // export function ARScene({ apiKey }: ARSceneProps) {
// // //   TerminalLogger.info('ARSCENE.TSX', 'Minimal version - Component mounted');

// // //   const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);
// // //   const audioControllerRef = useRef<AudioController>(new AudioController());
// // //   const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

// // //   useEffect(() => {
// // //     DebugLogger.success('ARScene', 'AR Reading Enhancement initialized (WITH COLOR OVERLAY)');
// // //   }, [apiKey]);

// // //   useEffect(() => {
// // //     if (sceneAnalysis && audioControllerRef.current) {
// // //       TerminalLogger.info('ARSCENE.TSX', `Updating audio for scene: ${sceneAnalysis.mood}`);
// // //       audioControllerRef.current.playAmbient(sceneAnalysis);
// // //     }
// // //   }, [sceneAnalysis]);

// // //   const handleAnalysis = (analysis: SceneAnalysis) => {
// // //     TerminalLogger.success('ARSCENE.TSX', 'handleAnalysis called', analysis);
// // //     setSceneAnalysis(analysis);
// // //   };

// // //   return (
// // //     <>
// // //       <button
// // //         onClick={() => store.enterAR()}
// // //         style={{
// // //           position: 'fixed',
// // //           bottom: '20px',
// // //           left: '50%',
// // //           transform: 'translateX(-50%)',
// // //           padding: '12px 24px',
// // //           fontSize: '16px',
// // //           backgroundColor: '#667eea',
// // //           color: 'white',
// // //           border: 'none',
// // //           borderRadius: '8px',
// // //           cursor: 'pointer',
// // //           zIndex: 1000,
// // //         }}
// // //       >
// // //         Enter VR
// // //       </button>

// // //       <Canvas
// // //         style={{
// // //           position: 'absolute',
// // //           top: 0,
// // //           left: 0,
// // //           width: '100%',
// // //           height: '100%',
// // //         }}
// // //         gl={{ alpha: true }}
// // //       >
// // //         <XR store={store}>
// // //           <ambientLight intensity={1} />
          
// // //           <MinimalHUD sceneAnalysis={sceneAnalysis} />

// // //           {/* Color overlay - a semi-transparent plane that tints everything */}
// // //           <ColorOverlay sceneAnalysis={sceneAnalysis} />

// // //           {/* Test boxes at different distances */}
// // //           <mesh position={[0, 0, -5]}>
// // //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// // //             <meshStandardMaterial color="white" />
// // //           </mesh>

// // //           <mesh position={[0.5, 0, -8]}>
// // //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// // //             <meshStandardMaterial color="white" />
// // //           </mesh>

// // //           <mesh position={[-0.5, 0, -10]}>
// // //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// // //             <meshStandardMaterial color="white" />
// // //           </mesh>
// // //         </XR>
// // //       </Canvas>

// // //       <CameraCapture
// // //         ref={cameraCaptureRef}
// // //         apiKey={apiKey}
// // //         onAnalysis={handleAnalysis}
// // //         captureInterval={30000}
// // //       />
// // //     </>
// // //   );
// // // }

// // import { useState, useEffect, useRef } from 'react';
// // import { Canvas } from '@react-three/fiber';
// // import { XR, createXRStore } from '@react-three/xr';
// // import { Text } from '@react-three/drei';
// // import { CameraCapture } from './CameraCapture';
// // import { AudioController } from '../services/AudioController';
// // import { SceneAnalysis } from '../types/SceneAnalysis';
// // import { DebugLogger } from '../services/DebugLogger';
// // import { TerminalLogger } from '../utils/terminalLogger';
// // import { ColorOverlay } from './ColorOverlay';

// // interface ARSceneProps {
// //   apiKey: string;
// // }

// // const store = createXRStore();

// // // MINIMAL HUD - just text, no fancy stuff
// // function MinimalHUD({ sceneAnalysis }: { sceneAnalysis: SceneAnalysis | null }) {
// //   const hudPosition: [number, number, number] = [-0.8, 0.4, -1.2];

// //   if (!sceneAnalysis) {
// //     return (
// //       <Text
// //         position={hudPosition}
// //         fontSize={0.06}
// //         color="white"
// //         anchorX="center"
// //         anchorY="middle"
// //         outlineWidth={0.004}
// //         outlineColor="black"
// //       >
// //         Analyzing...
// //       </Text>
// //     );
// //   }

// //   return (
// //     <group position={hudPosition}>
// //       <Text
// //         position={[0, 0.05, 0]}
// //         fontSize={0.08}
// //         color="white"
// //         anchorX="center"
// //         anchorY="middle"
// //         outlineWidth={0.006}
// //         outlineColor="black"
// //       >
// //         {sceneAnalysis.mood.toUpperCase()}
// //       </Text>
      
// //       <Text
// //         position={[0, -0.02, 0]}
// //         fontSize={0.04}
// //         color="white"
// //         anchorX="center"
// //         anchorY="middle"
// //         outlineWidth={0.003}
// //         outlineColor="black"
// //       >
// //         {sceneAnalysis.setting} • {sceneAnalysis.time_of_day}
// //       </Text>

// //       <Text
// //         position={[0, -0.06, 0]}
// //         fontSize={0.03}
// //         color="white"
// //         anchorX="center"
// //         anchorY="middle"
// //         outlineWidth={0.002}
// //         outlineColor="black"
// //       >
// //         Intensity: {sceneAnalysis.intensity}/10
// //       </Text>
// //     </group>
// //   );
// // }

// // export function ARScene({ apiKey }: ARSceneProps) {
// //   TerminalLogger.info('ARSCENE.TSX', 'Minimal version - Component mounted');

// //   const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);
// //   const audioControllerRef = useRef<AudioController>(new AudioController());
// //   const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

// //   useEffect(() => {
// //     DebugLogger.success('ARScene', 'AR Reading Enhancement initialized (WITH COLOR OVERLAY)');
// //   }, [apiKey]);

// //   useEffect(() => {
// //     if (sceneAnalysis && audioControllerRef.current) {
// //       TerminalLogger.info('ARSCENE.TSX', `Updating audio for scene: ${sceneAnalysis.mood}`);
// //       audioControllerRef.current.playAmbient(sceneAnalysis);
// //     }
// //   }, [sceneAnalysis]);

// //   const handleAnalysis = (analysis: SceneAnalysis) => {
// //     TerminalLogger.success('ARSCENE.TSX', 'handleAnalysis called', analysis);
// //     setSceneAnalysis(analysis);
// //   };

// //   return (
// //     <>
// //       <button
// //         onClick={() => store.enterAR()}
// //         style={{
// //           position: 'fixed',
// //           bottom: '20px',
// //           left: '50%',
// //           transform: 'translateX(-50%)',
// //           padding: '12px 24px',
// //           fontSize: '16px',
// //           backgroundColor: '#667eea',
// //           color: 'white',
// //           border: 'none',
// //           borderRadius: '8px',
// //           cursor: 'pointer',
// //           zIndex: 1000,
// //         }}
// //       >
// //         Enter VR
// //       </button>

// //       <Canvas
// //         style={{
// //           position: 'absolute',
// //           top: 0,
// //           left: 0,
// //           width: '100%',
// //           height: '100%',
// //         }}
// //         gl={{ alpha: true }}
// //       >
// //         <XR store={store}>
// //           <ambientLight intensity={1} />
          
// //           <MinimalHUD sceneAnalysis={sceneAnalysis} />

// //           {/* SUPER OBVIOUS RED TEST - you should see a big red square */}
// //           <mesh position={[0, 0, -2]}>
// //             <planeGeometry args={[2, 2]} />
// //             <meshBasicMaterial color="red" transparent opacity={0.5} side={2} />
// //           </mesh>

// //           {/* Test boxes at different distances */}
// //           <mesh position={[0, 0, -5]}>
// //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// //             <meshStandardMaterial color="white" />
// //           </mesh>

// //           <mesh position={[0.5, 0, -8]}>
// //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// //             <meshStandardMaterial color="white" />
// //           </mesh>

// //           <mesh position={[-0.5, 0, -10]}>
// //             <boxGeometry args={[0.3, 0.3, 0.3]} />
// //             <meshStandardMaterial color="white" />
// //           </mesh>
// //         </XR>
// //       </Canvas>

// //       <CameraCapture
// //         ref={cameraCaptureRef}
// //         apiKey={apiKey}
// //         onAnalysis={handleAnalysis}
// //         captureInterval={30000}
// //       />
// //     </>
// //   );
// // }

// import { useState, useEffect, useRef } from 'react';
// import { Canvas } from '@react-three/fiber';
// import { XR, createXRStore } from '@react-three/xr';
// import { Text } from '@react-three/drei';
// import { CameraCapture } from './CameraCapture';
// import { AudioController } from '../services/AudioController';
// import { SceneAnalysis } from '../types/SceneAnalysis';
// import { DebugLogger } from '../services/DebugLogger';
// import { TerminalLogger } from '../utils/terminalLogger';
// import { ColorOverlay } from './ColorOverlay';

// interface ARSceneProps {
//   apiKey: string;
// }

// const store = createXRStore();

// // MINIMAL HUD - just text, no fancy stuff
// function MinimalHUD({ sceneAnalysis }: { sceneAnalysis: SceneAnalysis | null }) {
//   const hudPosition: [number, number, number] = [-0.8, 0.4, -1.2];

//   if (!sceneAnalysis) {
//     return (
//       <Text
//         position={hudPosition}
//         fontSize={0.06}
//         color="white"
//         anchorX="center"
//         anchorY="middle"
//         outlineWidth={0.004}
//         outlineColor="black"
//       >
//         Analyzing...
//       </Text>
//     );
//   }

//   return (
//     <group position={hudPosition}>
//       <Text
//         position={[0, 0.05, 0]}
//         fontSize={0.08}
//         color="white"
//         anchorX="center"
//         anchorY="middle"
//         outlineWidth={0.006}
//         outlineColor="black"
//       >
//         {sceneAnalysis.mood.toUpperCase()}
//       </Text>
      
//       <Text
//         position={[0, -0.02, 0]}
//         fontSize={0.04}
//         color="white"
//         anchorX="center"
//         anchorY="middle"
//         outlineWidth={0.003}
//         outlineColor="black"
//       >
//         {sceneAnalysis.setting} • {sceneAnalysis.time_of_day}
//       </Text>

//       <Text
//         position={[0, -0.06, 0]}
//         fontSize={0.03}
//         color="white"
//         anchorX="center"
//         anchorY="middle"
//         outlineWidth={0.002}
//         outlineColor="black"
//       >
//         Intensity: {sceneAnalysis.intensity}/10
//       </Text>
//     </group>
//   );
// }

// export function ARScene({ apiKey }: ARSceneProps) {
//   TerminalLogger.info('ARSCENE.TSX', 'Minimal version - Component mounted');

//   const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);
//   const audioControllerRef = useRef<AudioController>(new AudioController());
//   const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

//   useEffect(() => {
//     DebugLogger.success('ARScene', 'AR Reading Enhancement initialized (WITH COLOR OVERLAY)');
//   }, [apiKey]);

//   useEffect(() => {
//     if (sceneAnalysis && audioControllerRef.current) {
//       TerminalLogger.info('ARSCENE.TSX', `Updating audio for scene: ${sceneAnalysis.mood}`);
//       audioControllerRef.current.playAmbient(sceneAnalysis);
//     }
//   }, [sceneAnalysis]);

//   const handleAnalysis = (analysis: SceneAnalysis) => {
//     TerminalLogger.success('ARSCENE.TSX', 'handleAnalysis called', analysis);
//     setSceneAnalysis(analysis);
//   };

//   return (
//     <>
//       <button
//         onClick={() => store.enterAR()}
//         style={{
//           position: 'fixed',
//           bottom: '20px',
//           left: '50%',
//           transform: 'translateX(-50%)',
//           padding: '12px 24px',
//           fontSize: '16px',
//           backgroundColor: '#667eea',
//           color: 'white',
//           border: 'none',
//           borderRadius: '8px',
//           cursor: 'pointer',
//           zIndex: 1000,
//         }}
//       >
//         Enter VR
//       </button>

//       <Canvas
//         style={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           width: '100%',
//           height: '100%',
//         }}
//         gl={{ alpha: true }}
//       >
//         <XR store={store}>
//           <ambientLight intensity={1} />
          
//           <MinimalHUD sceneAnalysis={sceneAnalysis} />

//           {/* Color overlay that changes based on mood */}
//           <ColorOverlay sceneAnalysis={sceneAnalysis} />

//           {/* Test boxes at different distances */}
//           <mesh position={[0, 0, -5]}>
//             <boxGeometry args={[0.3, 0.3, 0.3]} />
//             <meshStandardMaterial color="white" />
//           </mesh>

//           <mesh position={[0.5, 0, -8]}>
//             <boxGeometry args={[0.3, 0.3, 0.3]} />
//             <meshStandardMaterial color="white" />
//           </mesh>

//           <mesh position={[-0.5, 0, -10]}>
//             <boxGeometry args={[0.3, 0.3, 0.3]} />
//             <meshStandardMaterial color="white" />
//           </mesh>
//         </XR>
//       </Canvas>

//       <CameraCapture
//         ref={cameraCaptureRef}
//         apiKey={apiKey}
//         onAnalysis={handleAnalysis}
//         captureInterval={30000}
//       />
//     </>
//   );
// }

import { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { XR, createXRStore } from '@react-three/xr';
import { Text } from '@react-three/drei';
import { CameraCapture } from './CameraCapture';
import { AudioController } from '../services/AudioController';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { DebugLogger } from '../services/DebugLogger';
import { TerminalLogger } from '../utils/terminalLogger';
import { MoodModels } from './MoodModels';

interface ARSceneProps {
  apiKey: string;
}

const store = createXRStore();

// MINIMAL HUD - just text, no fancy stuff
function MinimalHUD({ sceneAnalysis }: { sceneAnalysis: SceneAnalysis | null }) {
  const hudPosition: [number, number, number] = [-0.8, 0.4, -1.2];

  if (!sceneAnalysis) {
    return (
      <Text
        position={hudPosition}
        fontSize={0.06}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.004}
        outlineColor="black"
      >
        Analyzing...
      </Text>
    );
  }

  return (
    <group position={hudPosition}>
      <Text
        position={[0, 0.05, 0]}
        fontSize={0.08}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.006}
        outlineColor="black"
      >
        {sceneAnalysis.mood.toUpperCase()}
      </Text>
      
      <Text
        position={[0, -0.02, 0]}
        fontSize={0.04}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.003}
        outlineColor="black"
      >
        {sceneAnalysis.setting} • {sceneAnalysis.time_of_day}
      </Text>

      <Text
        position={[0, -0.06, 0]}
        fontSize={0.03}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.002}
        outlineColor="black"
      >
        Intensity: {sceneAnalysis.intensity}/10
      </Text>
    </group>
  );
}

export function ARScene({ apiKey }: ARSceneProps) {
  TerminalLogger.info('ARSCENE.TSX', 'VR-ready version - Component mounted');

  const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);
  const audioControllerRef = useRef<AudioController>(new AudioController());
  const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

  useEffect(() => {
    DebugLogger.success('ARScene', 'AR Reading Enhancement initialized (Audio + Models)');
  }, [apiKey]);

  useEffect(() => {
    if (sceneAnalysis && audioControllerRef.current) {
      TerminalLogger.info('ARSCENE.TSX', `Updating audio for scene: ${sceneAnalysis.mood}`);
      audioControllerRef.current.playAmbient(sceneAnalysis);
    }
  }, [sceneAnalysis]);

  const handleAnalysis = (analysis: SceneAnalysis) => {
    TerminalLogger.success('ARSCENE.TSX', 'handleAnalysis called', analysis);
    TerminalLogger.success(
      'ARSCENE.TSX',
      `🎭 Scene Updated: ${analysis.mood.toUpperCase()} (${analysis.setting}, ${analysis.time_of_day}, ${analysis.weather})`
    );
    DebugLogger.success(
      'ARScene',
      `Scene updated: ${analysis.mood}/${analysis.setting}/${analysis.weather} @ ${analysis.time_of_day}`
    );
    if (analysis.detected_text_snippet && analysis.detected_text_snippet !== 'Unable to detect text') {
      DebugLogger.info('ARScene', `Detected: "${analysis.detected_text_snippet.substring(0, 60)}..."`);
      TerminalLogger.info('ARSCENE.TSX', `📝 Text: "${analysis.detected_text_snippet.substring(0, 80)}${analysis.detected_text_snippet.length > 80 ? '...' : ''}"`);
    }
    setSceneAnalysis(analysis);
  };

  return (
    <>
      <button
        onClick={() => store.enterAR()}
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '12px 24px',
          fontSize: '16px',
          backgroundColor: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          zIndex: 1000,
        }}
      >
        Enter VR
      </button>

      <Canvas
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
        gl={{ alpha: true }}
      >
        <XR store={store}>
          <ambientLight intensity={1} />

          <MinimalHUD sceneAnalysis={sceneAnalysis} />

          {/* 3D Models based on mood */}
          <MoodModels sceneAnalysis={sceneAnalysis} />
        </XR>
      </Canvas>

      <CameraCapture
        ref={cameraCaptureRef}
        apiKey={apiKey}
        onAnalysis={handleAnalysis}
        captureInterval={30000}
      />
    </>
  );
}