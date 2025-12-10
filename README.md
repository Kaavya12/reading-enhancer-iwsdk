# AR Reading Enhancement for Meta Quest

An immersive AR/VR application that enhances physical reading experiences using passthrough camera technology and Vision Language Models (VLM). The system captures what you're reading, analyzes the content's emotional tone and setting, then dynamically generates ambient audio and 3D visual atmospheres that surround you in virtual reality.

## Overview

This application transforms reading into a multi-sensory experience by:
1. **Capturing** frames from your device camera every 30 seconds
2. **Analyzing** the text using Claude Vision API to extract mood, setting, time, weather, and emotional intensity
3. **Rendering** immersive 3D atmospheres with mood-appropriate models and audio
4. **Adapting** smoothly as the story evolves, creating a living environment around your reading

## Features

### Core Functionality
- **Intelligent Camera Capture**: Automatic frame capture every 30 seconds from rear-facing camera (configurable interval)
- **AI-Powered Text Analysis**: Claude 3.7 Sonnet Vision model extracts text and analyzes narrative elements
- **3D Mood Visualization**: GLTF 3D models dynamically loaded based on detected mood (peaceful trees, tense lightning, mysterious orbs, etc.)
- **Layered Audio System**: Multi-track ambient audio mixing setting sounds, weather effects, and mood enhancers
- **VR-Ready HUD**: Minimalist heads-up display showing current mood, setting, time, and intensity
- **Smooth Transitions**: Audio crossfading (2-second default) and model swapping for seamless atmosphere changes

### Technical Highlights
- **WebXR Integration**: Full VR support via @react-three/xr for Meta Quest devices
- **Passthrough Mode**: Transparent canvas overlay preserving real-world visibility
- **Debug Logging**: Dual-channel logging system (browser console + terminal) for development and diagnostics
- **Config-Driven Assets**: JSON configuration files for audio and 3D model mappings
- **Error Boundaries**: React error boundaries with graceful fallbacks
- **Responsive Performance**: Optimized 3D rendering with suspense boundaries and lazy loading

## Tech Stack

### Core Technologies
- **React 19.2** - UI framework with hooks and forwardRef patterns
- **TypeScript 5.9** - Type-safe development
- **Three.js 0.181** - WebGL 3D rendering engine
- **React Three Fiber 9.4** - Declarative Three.js in React
- **@react-three/drei 10.7** - Three.js helpers (Text, useGLTF)
- **@react-three/xr 6.6** - WebXR/VR integration layer

### AI & Services
- **Anthropic SDK 0.71** - Claude Vision API client
- **Claude 3.7 Sonnet** - Vision-language model for text extraction and analysis

### Build & Development
- **Vite 7.2** - Lightning-fast build tool and dev server
- **@vitejs/plugin-basic-ssl** - HTTPS for WebXR requirements
- **Custom Terminal Log Plugin** - Real-time server-side logging

## Prerequisites

- Node.js 18+ and npm
- Anthropic API key ([Get one here](https://console.anthropic.com))
- HTTPS enabled for WebXR (Vite handles this automatically in dev mode)
- Camera permissions for frame capture

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd reading-enhancer
```

2. Install dependencies:
```bash
npm install
```

3. Set up your API key (choose one method):

   **Option A: Environment Variable (Recommended)**
   ```bash
   cp .env.example .env
   # Edit .env and add your API key
   ```

   **Option B: Runtime Configuration**
   - The app will prompt you to enter your API key on first launch
   - The key will be saved in localStorage

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `https://localhost:3000` (note: HTTPS is required for WebXR).

## Usage

### Desktop/Browser Testing
1. Allow camera access when prompted
2. The app will capture frames from your camera every 30 seconds
3. Point your camera at a book or text
4. Watch as the background colors and effects change based on the content
5. Use the info button (top-right) to view the status panel showing detected mood and settings
6. Click the refresh button in the status panel to manually trigger immediate analysis

### Meta Quest
1. Enable Developer Mode on your Quest device
2. Connect to the same network as your development machine
3. Open the browser on Quest
4. Navigate to your development server URL
5. Grant camera and XR permissions
6. Start reading with enhanced atmosphere!

## Architecture

### System Design Principles

1. **Service-Oriented Architecture**: Core functionality separated into reusable services (VLM, Audio, Model controllers)
2. **Declarative 3D**: React Three Fiber enables component-based 3D scene composition
3. **Type Safety First**: Comprehensive TypeScript interfaces for all data structures
4. **Config-Driven Assets**: JSON configuration files enable non-code asset management
5. **Performance Optimization**: Suspense boundaries, lazy loading, and optimized re-renders
6. **Development Experience**: Dual logging channels and comprehensive debug instrumentation

### Project Structure

```
reading-enhancer/
├── src/
│   ├── components/
│   │   ├── ARScene.tsx              # Main VR scene orchestrator with XR store
│   │   ├── MoodModels.tsx           # Dynamic 3D model renderer (GLTF loader)
│   │   ├── CameraCapture.tsx        # Camera integration with ref forwarding
│   │   ├── VibeHUD.tsx              # VR heads-up display (unused in current version)
│   │   ├── StatusPanel.tsx          # Status display panel (unused)
│   │   ├── DebugPanel.tsx           # Debug console overlay (unused)
│   │   ├── ColorOverlay.tsx         # Mood-based color tinting (experimental)
│   │   ├── DistanceFog.tsx          # Three.js fog effects (experimental)
│   │   ├── MoodFog.ts               # Fog system (experimental)
│   │   ├── ParticleEffects.tsx      # Weather particle systems (not implemented)
│   │   ├── BackgroundAtmosphere.tsx # Color gradient system (replaced by models)
│   │   └── ErrorBoundary.tsx        # React error boundary
│   ├── services/
│   │   ├── VLMService.ts            # Claude Vision API client with retry logic
│   │   ├── AudioController.ts       # Multi-track audio manager with crossfading
│   │   ├── ModelController.ts       # 3D model config and state management
│   │   └── DebugLogger.ts           # Centralized logging service
│   ├── types/
│   │   └── SceneAnalysis.ts         # TypeScript interfaces (Mood, Setting, Weather, etc.)
│   ├── utils/
│   │   ├── colorMappings.ts         # Mood→RGB color mappings
│   │   └── terminalLogger.ts        # Terminal-side logging utilities
│   ├── App.tsx                      # Root component with API key management
│   └── main.tsx                     # React app entry point
├── public/
│   └── assets/
│       ├── audio/
│       │   ├── audio-config.json    # Audio file mappings (settings/weather/mood)
│       │   ├── AUDIO-GUIDE.md       # Audio asset documentation
│       │   └── ambient/             # Organized by setting/weather/mood
│       └── models/
│           ├── model-config.json    # 3D model configurations per mood
│           ├── peaceful/            # GLTF models for peaceful mood
│           ├── tense/               # GLTF models for tense mood
│           ├── mysterious/          # GLTF models for mysterious mood
│           └── [mood]/              # Additional mood-specific directories
├── server/
│   └── logPlugin.ts                 # Vite plugin for terminal logging
├── vite.config.ts                   # Vite configuration with SSL and host settings
├── tsconfig.json                    # TypeScript compiler options
└── package.json
```

### Component Hierarchy

```
App.tsx (API key management)
└── ErrorBoundary
    └── ARScene (XR store, scene orchestration)
        ├── Canvas (React Three Fiber)
        │   └── XR (WebXR context)
        │       ├── ambientLight
        │       ├── MinimalHUD (Text-based overlay)
        │       └── MoodModels (GLTF scenes)
        │           └── Suspense → MoodScene
        └── CameraCapture (headless, ref-exposed)
```

### Data Flow

```
1. Camera → CameraCapture component
   ↓ (base64 JPEG, every 30s)
2. VLMService.analyzeImage()
   ↓ (Claude API call)
3. SceneAnalysis returned
   ↓ (onAnalysis callback)
4. ARScene.handleAnalysis()
   ├─→ AudioController.playAmbient() → Multi-track audio mixing
   └─→ MoodModels re-render → GLTF model loading
```

## Content Analysis & Mappings

### VLM Analysis Schema

The Claude Vision API analyzes each camera frame and returns:

```typescript
interface SceneAnalysis {
  mood: 'tense' | 'peaceful' | 'mysterious' | 'adventurous' | 'romantic' | 'dark' | 'whimsical';
  setting: 'urban' | 'forest' | 'ocean' | 'indoor' | 'space' | 'fantasy' | 'historical';
  time_of_day: 'morning' | 'afternoon' | 'evening' | 'night';
  weather: 'clear' | 'rainy' | 'stormy' | 'snowy' | 'foggy' | 'none';
  intensity: number; // 1-10 scale
  detected_text_snippet: string; // Extracted text from book
}
```

### Mood Mappings

Each mood triggers specific 3D models and audio layers:

| Mood | 3D Models | Audio Layers | Visual Atmosphere |
|------|-----------|--------------|-------------------|
| **Tense** | Cloud lightning, gates | Heartbeat, heavy breathing, suspense drone | Red/orange tones |
| **Peaceful** | Stylized trees, clouds | Nature sounds, meditation gong, zen ambience | Soft blue/green |
| **Mysterious** | Magical orbs, crystals, water orb | Whispers, eerie FX, enigmatic tones | Purple/dark blue |
| **Adventurous** | Fantasy sword | Epic winds, orchestral tones, dynamic ambience | Bright orange/yellow |
| **Romantic** | Color orbs | Soft voices, piano notes, gentle ambience | Pink/warm tones |
| **Dark** | Fantasy sky background | Ominous drones, horror textures, demon roars | Dark gray/black |
| **Whimsical** | Low-poly tree scene, color orbs | Ancient spirits, playful bells, quirky sounds | Pastel rainbow |

### Audio Layering System

The `AudioController` mixes up to 3 simultaneous tracks:

1. **Setting Layer** (Primary ambient): Environment-specific background
   - Urban: City traffic, crowd murmurs
   - Forest: Birds chirping, wind through trees, wheat fields
   - Ocean: Waves crashing, beach sounds
   - Indoor: Fireplace crackling, clock ticking, room tone
   - Space: Sci-fi drones, ambient hums
   - Fantasy: Magical winds, ethereal tones
   - Historical: Antique clocks, crowd voices

2. **Weather Layer** (Conditional): Only plays when weather ≠ 'none'
   - Rainy: Light rain, gentle precipitation
   - Stormy: Heavy rain, thunder, intense storm
   - Snowy: Footsteps in snow, howling wind
   - Foggy: Eerie wind ambience

3. **Mood Enhancer Layer** (Emotional): Subtle mood reinforcement
   - Volume: 30% (0.3) for subtlety
   - Examples: heartbeat for tension, whispers for mystery, piano for romance

### Audio Configuration

Audio files are mapped via `public/assets/audio/audio-config.json`:

```json
{
  "settings": { "urban": [{ "file": "...", "volume": 0.6, "tags": [...] }] },
  "weather": { "rainy": [{ "file": "...", "volume": 0.5, "tags": [...] }] },
  "mood": { "tense": [{ "file": "...", "volume": 0.3, "tags": [...] }] }
}
```

Each category can have multiple files; the system randomly selects one per track.

## Adding Audio Assets

**You can use ANY audio files you find!** The app now uses a flexible config system.

### Quick Setup
1. Download audio files from sources like:
   - [Freesound.org](https://freesound.org)
   - [Zapsplat](https://www.zapsplat.com)
   - [BBC Sound Effects](https://sound-effects.bbcrewind.co.uk)

2. Place them in the folders under `public/assets/audio/`

3. Edit `public/assets/audio/audio-config.json` with your actual filenames:
   ```json
   {
     "settings": {
       "urban": [
         {
           "file": "whatever-you-named-it.mp3",
           "volume": 0.6,
           "tags": ["city", "traffic", "ambient"]
         }
       ]
     }
   }
   ```

**See `public/assets/audio/AUDIO-GUIDE.md` for detailed instructions, tips, and examples.**

## Configuration & Customization

### Key Design Decisions

#### 1. **Camera Capture Strategy**
- **Interval**: 30 seconds (configurable in `ARScene.tsx`)
- **Resolution**: 1280x720 ideal (Quest-optimized balance)
- **Facing Mode**: `environment` (rear camera for book scanning)
- **Format**: JPEG base64 @ 0.8 quality (API transmission efficiency)
- **Debug Feature**: Auto-downloads captured frames for validation

```typescript
// ARScene.tsx
<CameraCapture
  apiKey={apiKey}
  onAnalysis={handleAnalysis}
  captureInterval={30000}  // milliseconds - adjust here
/>
```

#### 2. **VLM Prompt Engineering**
The prompt in `VLMService.ts` is optimized for:
- **Text extraction priority**: Emphasizes reading even partial/blurry text
- **Structured JSON output**: Forces consistent response schema
- **Mood classification**: 7 distinct emotional categories
- **Multi-dimensional analysis**: Mood + setting + time + weather + intensity
- **Fallback handling**: Graceful degradation on API errors

#### 3. **Audio Crossfading**
- **Fade Duration**: 2 seconds (2000ms) in `AudioController`
- **Step Interpolation**: 20 steps for smooth transitions
- **Volume Multiplier**: Intensity (1-10) scales final volume
- **Max Concurrent Tracks**: 3 (setting + weather + mood)

```typescript
// AudioController.ts
private fadeDuration: number = 2000; // Adjust fade speed
```

#### 4. **3D Model Loading**
- **Format**: GLTF/GLB for optimal WebGL performance
- **Loading**: `useGLTF` hook with Suspense boundaries
- **Positioning**: Configured per-model in `model-config.json`
- **Cloning**: Each scene is cloned to prevent shared state bugs

```json
// public/assets/models/model-config.json
{
  "peaceful": [
    {
      "file": "stylized_tree.glb",
      "position": [1.5, 0, -2.5],  // [x, y, z] in meters
      "scale": 0.6,                  // Uniform scale multiplier
      "rotation": [0, 0, 0]          // [x, y, z] in degrees
    }
  ]
}
```

#### 5. **Logging Architecture**
Two parallel logging channels:
- **Browser Console**: `DebugLogger` service for runtime debugging
- **Terminal Output**: `TerminalLogger` + Vite plugin for dev monitoring
- Log levels: `info`, `success`, `warn`, `error`
- Format: `[Service/Component] message`

#### 6. **WebXR Store Configuration**
```typescript
// ARScene.tsx
const store = createXRStore({
  foveation: 0,      // Disabled for maximum clarity (Quest optimization)
  frameRate: 90,     // Target 90fps for VR comfort
});
```

### Customization Points

#### Adding New Moods
1. Add mood to `SceneAnalysis.ts` union type
2. Create color mapping in `utils/colorMappings.ts`
3. Add 3D models in `public/assets/models/[mood]/`
4. Update `model-config.json` with model configs
5. Add audio files and update `audio-config.json`

#### Changing Audio Files
Edit `public/assets/audio/audio-config.json`:
```json
{
  "settings": {
    "urban": [
      {
        "file": "your-file.mp3",
        "volume": 0.6,
        "tags": ["descriptive", "tags"]
      }
    ]
  }
}
```

Audio files support: `.mp3`, `.wav`, `.ogg`

#### Adjusting HUD Position
```typescript
// ARScene.tsx - MinimalHUD component
const hudPosition: [number, number, number] = [-0.8, 0.4, -1.2];
// [x, y, z] where:
// x: -left/+right
// y: -down/+up
// z: -forward/+backward
```

#### VLM Model Selection
```typescript
// VLMService.ts
private model: string = 'claude-3-7-sonnet-20250219';
// Options: claude-3-5-sonnet-20241022 (cheaper, less accurate)
//          claude-3-7-sonnet-20250219 (current, best vision)
```

## Performance Considerations

### Optimization Strategies

#### API & Network
- **VLM Call Rate**: 30-second intervals (120 calls/hour max)
- **Image Compression**: JPEG @ 0.8 quality (~100-200KB per frame)
- **Request Batching**: Single API call per analysis (no chunking)
- **Fallback Handling**: Returns default "peaceful/indoor" scene on API failure
- **Browser Cache**: Config files cached after first load

#### 3D Rendering
- **GLTF Optimization**: Models should be <5MB each for fast loading
- **Suspense Boundaries**: Prevent scene blocking during model load
- **Object Cloning**: Uses `scene.clone()` to avoid Three.js shared state
- **Render Optimization**: React Three Fiber automatic frame culling
- **VR Frame Rate**: Targets 90fps (Quest 2/3 native)

#### Audio System
- **Max Concurrent Tracks**: 3 audio elements (setting + weather + mood)
- **Crossfading**: 20-step interpolation over 2 seconds
- **Loop Management**: `loop=true` for ambient tracks (no reloading)
- **Memory**: HTMLAudioElement reused per track (no duplication)
- **Volume Scaling**: Intensity multiplier (1-10) reduces unnecessary loudness

#### Memory Management
- **Config Loading**: Fetched once on service initialization
- **Audio Preloading**: Only active tracks loaded, unused tracks fade out and release
- **Model Caching**: `useGLTF` provides automatic Three.js cache
- **Canvas Context**: Single WebGL context shared across all 3D objects
- **Cleanup**: Proper teardown in component unmount (camera streams, intervals, audio)

### Performance Metrics

| Metric | Target | Notes |
|--------|--------|-------|
| VR Frame Rate | 90 FPS | Quest 2/3 native refresh rate |
| VLM Response | 3-8 sec | Claude API latency (varies by load) |
| Audio Fade | 2 sec | Configurable in `AudioController` |
| Model Load | <1 sec | Depends on GLTF file size |
| Memory Usage | <500 MB | Browser + Three.js + audio buffers |

### Bottlenecks & Solutions

1. **Large GLTF Files**: Use Blender/gltf-pipeline to compress models
2. **API Rate Limits**: Anthropic allows ~1000 requests/min (well above 120/hr)
3. **Quest Browser Limits**: Test on device; Quest 2 has 6GB RAM total
4. **Audio Format Support**: Quest browser supports MP3/OGG (not FLAC/AAC)

## Troubleshooting

### Camera not working
- Ensure camera permissions are granted
- Check that you're using HTTPS
- Try refreshing the page

### API errors
- Verify your API key is correct
- Check your Anthropic account has credits
- Review browser console for specific error messages

### No audio playing
- Audio files must be present in `public/assets/audio/`
- Check browser console for 404 errors
- Ensure audio files are in MP3 format

### XR not working on Quest
- Verify Developer Mode is enabled
- Check that the site is served over HTTPS
- Grant all requested permissions in the browser

## Building for Production

```bash
npm run build
```

Deploy the `dist` folder to your hosting service. Ensure HTTPS is configured for WebXR support.

## Future Enhancements

- ✅ **Manual scene refresh button** (implemented)
- ✅ **Status panel** (implemented)
- Voice command integration
- Reading statistics and analytics
- Bookmark detection
- Custom atmosphere presets
- E-reader integration
- Haptic feedback integration
- 3D prop placement

## API Costs & Usage

### Anthropic API Pricing (as of 2025)

Using `claude-3-7-sonnet-20250219` (Claude 3.7 Sonnet):
- **Input**: $3.00 per million tokens
- **Output**: $15.00 per million tokens

#### Per-Analysis Breakdown
- **Image tokens**: ~1,600 tokens (1280x720 JPEG)
- **Prompt tokens**: ~200 tokens (system prompt)
- **Output tokens**: ~100 tokens (JSON response)
- **Total per call**: ~1,900 tokens = **$0.006 per analysis**

#### Reading Session Costs
| Duration | API Calls | Estimated Cost |
|----------|-----------|----------------|
| 30 minutes | 60 calls | $0.36 |
| 1 hour | 120 calls | $0.72 |
| 2 hours | 240 calls | $1.44 |
| Full book (8 hrs) | 960 calls | $5.76 |

### Cost Optimization Tips

1. **Increase Capture Interval**: Change to 60s for 50% savings
2. **Use Claude 3.5**: Downgrade to `claude-3-5-sonnet-20241022` for ~40% savings
3. **Manual Capture Mode**: Comment out interval, trigger manually when scene changes
4. **Local LLM**: Replace VLMService with local Llama 3.2 Vision (free, slower)

## Technical Implementation Details

### Service Layer Architecture

#### VLMService (`src/services/VLMService.ts`)
- **Singleton Pattern**: One instance per app lifecycle
- **Client Setup**: `dangerouslyAllowBrowser: true` for Quest browser usage
- **Error Handling**: Try-catch with fallback scene (peaceful/indoor)
- **Response Parsing**: Regex extraction of JSON from potentially verbose responses
- **Validation**: `isValidSceneAnalysis()` type guard ensures schema compliance

#### AudioController (`src/services/AudioController.ts`)
- **State Management**: Map<path, AudioSource> tracks active audio
- **Config Loading**: Async fetch of `audio-config.json` on initialization
- **File Selection**: Random selection from available options per category
- **Crossfade Algorithm**: Linear interpolation over 20 steps
- **Track Cleanup**: `fadeOutUnusedAudio()` stops tracks no longer in scene

#### ModelController (`src/services/ModelController.ts`)
- **Config-Driven**: Loads `model-config.json` for model-mood mappings
- **Change Detection**: `shouldUpdateModels()` prevents unnecessary re-renders
- **Path Resolution**: Prepends `/assets/models/{mood}/` to filenames

### Component Patterns

#### ARScene (Main Orchestrator)
```typescript
// XR Store: Centralized WebXR session management
const store = createXRStore();

// State Management: React useState for scene analysis
const [sceneAnalysis, setSceneAnalysis] = useState<SceneAnalysis | null>(null);

// Ref Pattern: Access child imperatives without prop drilling
const cameraCaptureRef = useRef<{ triggerManualCapture: () => void } | null>(null);

// Effect Chain: Audio update triggered by scene analysis changes
useEffect(() => {
  if (sceneAnalysis) audioControllerRef.current.playAmbient(sceneAnalysis);
}, [sceneAnalysis]);
```

#### CameraCapture (Headless Component)
- **forwardRef + useImperativeHandle**: Exposes `triggerManualCapture()` to parent
- **MediaStream API**: `getUserMedia({ video: { facingMode: 'environment' } })`
- **Canvas Capture**: Offscreen canvas for base64 JPEG encoding
- **Cleanup Pattern**: `useEffect` return function stops streams and clears intervals

#### MoodModels (Dynamic 3D Loader)
```typescript
// Suspense Pattern: Non-blocking GLTF load
<Suspense fallback={null}>
  <MoodScene path={modelPath} mood={mood} />
</Suspense>

// useGLTF Hook: Three.js GLTF loader with caching
const { scene } = useGLTF(path);

// Clone Pattern: Avoid shared Three.js state
<primitive object={scene.clone()} position={[x, y, z]} />
```

### TypeScript Architecture

#### Type Definitions (`src/types/SceneAnalysis.ts`)
- **Union Types**: Strict mood/setting/weather enums prevent invalid states
- **Interface Composition**: `SceneAnalysis` combines all analysis dimensions
- **Branded Types**: RGB and ColorGradient enforce color structure

#### Type Safety Patterns
```typescript
// Type guard for runtime validation
private isValidSceneAnalysis(obj: any): obj is SceneAnalysis {
  return typeof obj.mood === 'string' && ...
}

// Generic audio source typing
interface AudioSource {
  audio: HTMLAudioElement;
  type: 'ambient' | 'weather' | 'mood';
  targetVolume: number;
}
```

### WebXR Integration

#### Passthrough Configuration
```typescript
// Transparent canvas for AR passthrough
<Canvas gl={{ alpha: true }} />

// XR session wraps 3D content
<XR store={store}>
  {/* 3D content here */}
</XR>
```

#### VR Button Pattern
```typescript
// Custom VR entry button (not default XRButton)
<button onClick={() => store.enterAR()}>Enter VR</button>
```

### Build Configuration

#### Vite Setup (`vite.config.ts`)
- **basicSsl Plugin**: Self-signed cert for HTTPS (required for WebXR)
- **Host Exposure**: `host: true` enables Quest device access via local network
- **Optimization**: Pre-bundles Three.js ecosystem for faster dev startup

#### Development Features
- **Custom Log Plugin**: `terminalLogPlugin()` captures browser logs to terminal
- **Hot Module Replacement**: Vite HMR preserves VR session during dev
- **TypeScript Checking**: `tsc && vite build` ensures type safety before production

## Known Limitations & Future Work

### Current Limitations
1. **Camera Disabled in Current Build**: Lines 1404-1409 in `ARScene.tsx` comment out CameraCapture (for testing)
2. **Forced Peaceful Scene**: `MoodModels.tsx` hardcoded to peaceful for debugging
3. **No Particle System**: `ParticleEffects.tsx` exists but not integrated
4. **Unused UI Components**: StatusPanel, DebugPanel, VibeHUD superseded by MinimalHUD
5. **Single Model per Mood**: Currently loads first model only; config supports multiple

### Future Enhancements
- ✅ **Manual scene refresh button** (implemented but disabled)
- ✅ **Status panel** (implemented but unused)
- **Multi-model support**: Render all configured models per mood
- **Particle weather effects**: Rain/snow overlays
- **Voice command integration**: "Change mood to tense"
- **Reading statistics**: Track time per mood, favorite genres
- **Bookmark detection**: Save atmosphere at specific pages
- **Custom atmosphere presets**: User-defined mood-model-audio combos
- **E-reader integration**: Direct text stream from Kindle API
- **Haptic feedback**: Rumble on mood transitions (Quest controllers)
- **3D prop placement**: Interactive object positioning in VR

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines
1. **Logging**: Use `DebugLogger` for services, `TerminalLogger` for components
2. **Type Safety**: All new functions must have explicit return types
3. **Config-Driven**: Prefer JSON config over hardcoded mappings
4. **Error Handling**: Always provide fallback for network/API failures
5. **Performance**: Profile on Quest hardware, not just desktop browser

## Support

For issues and questions:
- **Logs**: Check browser console for `DebugLogger` output
- **Terminal**: Review Vite dev server for `TerminalLogger` messages
- **Network**: Inspect API calls in browser DevTools Network tab
- **Quest Debugging**: Connect Quest via USB, use `chrome://inspect` for remote debugging
- **Assets**: Verify file paths match `audio-config.json` and `model-config.json`
