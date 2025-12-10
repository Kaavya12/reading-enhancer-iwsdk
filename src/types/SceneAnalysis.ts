export type Mood = 'tense' | 'peaceful' | 'mysterious';

export type Setting = 'urban' | 'forest' | 'ocean' | 'indoor' | 'space' | 'fantasy' | 'historical';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export type Weather = 'clear' | 'rainy' | 'stormy' | 'snowy' | 'foggy' | 'none';

export interface SceneAnalysis {
  mood: Mood;
  setting: Setting;
  time_of_day: TimeOfDay;
  weather: Weather;
  intensity: number; // 1-10
  detected_text_snippet: string;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface ColorGradient {
  primary: RGB;
  secondary: RGB;
  intensity_multiplier: number;
}

export interface AudioAsset {
  path: string;
  volume: number;
  loop: boolean;
}

export interface ParticleConfig {
  type: string;
  spawnRate: number;
  lifetime: number;
  spawnRadius: number;
}
