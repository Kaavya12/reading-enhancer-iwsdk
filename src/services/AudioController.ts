import { SceneAnalysis } from '../types/SceneAnalysis';
import { DebugLogger } from './DebugLogger';

interface AudioSource {
  audio: HTMLAudioElement;
  type: 'ambient' | 'weather' | 'mood';
  targetVolume: number;
}

interface AudioConfigItem {
  file: string;
  volume: number;
  tags: string[];
}

interface AudioConfig {
  settings: Record<string, AudioConfigItem[]>;
  weather: Record<string, AudioConfigItem[]>;
  mood: Record<string, AudioConfigItem[]>;
}

export class AudioController {
  private activeAudio: Map<string, AudioSource> = new Map();
  private fadeDuration: number = 2000; // 2 seconds
  private audioConfig: AudioConfig | null = null;

  constructor() {
    DebugLogger.info('AudioController', 'Initializing audio controller');
    this.loadAudioConfig();
  }

  private async loadAudioConfig(): Promise<void> {
    try {
      DebugLogger.info('AudioController', 'Loading audio-config.json...');
      const response = await fetch('/assets/audio/audio-config.json');

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      this.audioConfig = await response.json();

      if (this.audioConfig) {
        const totalFiles =
          Object.values(this.audioConfig.settings).flat().length +
          Object.values(this.audioConfig.weather).flat().length +
          Object.values(this.audioConfig.mood).flat().length;

        DebugLogger.success('AudioController', `Config loaded: ${totalFiles} audio files mapped`);
      }
    } catch (error) {
      DebugLogger.warn('AudioController', `Config load failed, using fallback: ${error}`);
      // Fallback to hardcoded paths if config file doesn't exist
      this.audioConfig = null;
    }
  }

  async playAmbient(sceneAnalysis: SceneAnalysis): Promise<void> {
    DebugLogger.info(
      'AudioController',
      `Playing ambient: ${sceneAnalysis.mood}/${sceneAnalysis.setting}/${sceneAnalysis.weather} (intensity: ${sceneAnalysis.intensity})`
    );

    const audioFiles = this.selectAudioFiles(sceneAnalysis);
    const volumeMultiplier = sceneAnalysis.intensity / 10;

    DebugLogger.info('AudioController', `Selected ${audioFiles.length} audio tracks`);

    // Fade out audio that's no longer needed
    await this.fadeOutUnusedAudio(audioFiles);

    // Play or adjust new audio
    for (const audioFile of audioFiles) {
      if (this.activeAudio.has(audioFile.path)) {
        // Audio already playing, adjust volume
        const source = this.activeAudio.get(audioFile.path)!;
        const newVolume = audioFile.volume * volumeMultiplier;
        source.targetVolume = newVolume;
        DebugLogger.info('AudioController', `Adjusting ${audioFile.type} volume to ${(newVolume * 100).toFixed(0)}%`);
        this.fadeVolume(source.audio, source.targetVolume, this.fadeDuration);
      } else {
        // Start new audio
        DebugLogger.info('AudioController', `Starting ${audioFile.type} track: ${audioFile.path.split('/').pop()}`);
        await this.fadeInAudio(audioFile.path, audioFile.volume * volumeMultiplier, audioFile.type);
      }
    }

    DebugLogger.success('AudioController', `Now playing ${this.activeAudio.size} audio tracks`);
  }

  private selectAudioFiles(
    sceneAnalysis: SceneAnalysis
  ): Array<{ path: string; volume: number; type: 'ambient' | 'weather' | 'mood' }> {
    const files: Array<{ path: string; volume: number; type: 'ambient' | 'weather' | 'mood' }> = [];

    // Primary: Setting-based ambient audio
    const settingAudio = this.getSettingAudio(sceneAnalysis.setting);
    if (settingAudio) {
      files.push({ path: settingAudio.path, volume: settingAudio.volume, type: 'ambient' });
    }

    // Secondary: Weather-based audio
    if (sceneAnalysis.weather !== 'none') {
      const weatherAudio = this.getWeatherAudio(sceneAnalysis.weather);
      if (weatherAudio) {
        files.push({ path: weatherAudio.path, volume: weatherAudio.volume, type: 'weather' });
      }
    }

    // Tertiary: Mood enhancer
    const moodAudio = this.getMoodAudio(sceneAnalysis.mood);
    if (moodAudio) {
      files.push({ path: moodAudio.path, volume: moodAudio.volume, type: 'mood' });
    }

    return files;
  }

  private getSettingAudio(setting: string): { path: string; volume: number } | null {
    // Try to use config file first
    if (this.audioConfig?.settings[setting]) {
      const options = this.audioConfig.settings[setting];
      const selected = options[Math.floor(Math.random() * options.length)];
      DebugLogger.info('AudioController', `Selected setting audio: ${selected.file} (from config)`);
      return {
        path: this.getAudioPath('ambient', setting, selected.file),
        volume: selected.volume,
      };
    }

    // Fallback to hardcoded paths
    const settingMap: Record<string, { file: string; volume: number }> = {
      urban: { file: 'city-traffic-distant.mp3', volume: 0.6 },
      forest: { file: 'birds-chirping.mp3', volume: 0.6 },
      ocean: { file: 'waves-crashing.mp3', volume: 0.6 },
      indoor: { file: 'fireplace-crackling.mp3', volume: 0.6 },
      space: { file: 'city-traffic-distant.mp3', volume: 0.6 },
      fantasy: { file: 'wind-through-trees.mp3', volume: 0.6 },
      historical: { file: 'clock-ticking.mp3', volume: 0.6 },
    };

    const match = settingMap[setting];
    if (!match) {
      DebugLogger.warn('AudioController', `No audio found for setting: ${setting}`);
      return null;
    }

    DebugLogger.info('AudioController', `Selected setting audio: ${match.file} (fallback)`);
    return {
      path: `/assets/audio/ambient/${setting}/${match.file}`,
      volume: match.volume,
    };
  }

  private getWeatherAudio(weather: string): { path: string; volume: number } | null {
    // Try to use config file first
    if (this.audioConfig?.weather[weather]) {
      const options = this.audioConfig.weather[weather];
      const selected = options[Math.floor(Math.random() * options.length)];
      DebugLogger.info('AudioController', `Selected weather audio: ${selected.file}`);
      return {
        path: this.getAudioPath('weather', '', selected.file),
        volume: selected.volume,
      };
    }

    // Fallback to hardcoded paths
    const weatherMap: Record<string, { file: string; volume: number }> = {
      rainy: { file: 'rain-gentle.mp3', volume: 0.5 },
      stormy: { file: 'storm.mp3', volume: 0.5 },
      snowy: { file: 'wind-howling.mp3', volume: 0.5 },
      foggy: { file: 'wind-howling.mp3', volume: 0.5 },
    };

    const match = weatherMap[weather];
    if (!match) {
      DebugLogger.warn('AudioController', `No audio found for weather: ${weather}`);
      return null;
    }

    DebugLogger.info('AudioController', `Selected weather audio: ${match.file} (fallback)`);
    return {
      path: `/assets/audio/ambient/weather/${match.file}`,
      volume: match.volume,
    };
  }

  private getMoodAudio(mood: string): { path: string; volume: number } | null {
    // ONLY allow peaceful, mysterious, or tense mood enhancers
    const allowedMoods = ['peaceful', 'mysterious', 'tense'];

    if (!allowedMoods.includes(mood)) {
      DebugLogger.info('AudioController', `Mood "${mood}" not in allowed list (peaceful/mysterious/tense), skipping mood enhancer`);
      return null;
    }

    // Try to use config file first
    if (this.audioConfig?.mood[mood]) {
      const options = this.audioConfig.mood[mood];
      const selected = options[Math.floor(Math.random() * options.length)];
      DebugLogger.info('AudioController', `Selected mood audio: ${selected.file}`);
      return {
        path: this.getAudioPath('mood-enhancers', mood, selected.file),
        volume: selected.volume,
      };
    }

    // Fallback to hardcoded paths
    const moodMap: Record<string, { file: string; volume: number }> = {
      tense: { file: 'heartbeat-slow.mp3', volume: 0.3 },
      mysterious: { file: 'whispers.mp3', volume: 0.3 },
      peaceful: { file: 'soft-ambient.mp3', volume: 0.3 },
    };

    const match = moodMap[mood];
    if (!match) {
      DebugLogger.warn('AudioController', `No audio found for mood: ${mood}`);
      return null;
    }

    DebugLogger.info('AudioController', `Selected mood audio: ${match.file} (fallback)`);
    return {
      path: `/assets/audio/mood-enhancers/${mood}/${match.file}`,
      volume: match.volume,
    };
  }

  private getAudioPath(category: string, subcategory: string, filename: string): string {
    if (subcategory) {
      return `/assets/audio/${category}/${subcategory}/${filename}`;
    }
    return `/assets/audio/ambient/${category}/${filename}`;
  }

  private async fadeInAudio(
    path: string,
    targetVolume: number,
    type: 'ambient' | 'weather' | 'mood'
  ): Promise<void> {
    const audio = new Audio(path);
    audio.loop = true;
    audio.volume = 0;

    try {
      await audio.play();
      this.activeAudio.set(path, { audio, type, targetVolume });
      DebugLogger.success('AudioController', `Fading in ${type}: ${path.split('/').pop()}`);
      this.fadeVolume(audio, targetVolume, this.fadeDuration);
    } catch (error) {
      DebugLogger.error('AudioController', `Failed to play ${path}: ${error}`);
    }
  }

  private async fadeOutUnusedAudio(
    neededFiles: Array<{ path: string; volume: number; type: string }>
  ): Promise<void> {
    const neededPaths = new Set(neededFiles.map((f) => f.path));

    for (const [path] of this.activeAudio.entries()) {
      if (!neededPaths.has(path)) {
        await this.fadeOutAudio(path);
      }
    }
  }

  private async fadeOutAudio(path: string): Promise<void> {
    const source = this.activeAudio.get(path);
    if (!source) return;

    DebugLogger.info('AudioController', `Fading out ${source.type}: ${path.split('/').pop()}`);
    await this.fadeVolume(source.audio, 0, this.fadeDuration);
    source.audio.pause();
    this.activeAudio.delete(path);
  }

  private fadeVolume(audio: HTMLAudioElement, targetVolume: number, duration: number): Promise<void> {
    return new Promise((resolve) => {
      const startVolume = audio.volume;
      const volumeDelta = targetVolume - startVolume;
      const steps = 20;
      const stepDuration = duration / steps;
      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        audio.volume = Math.max(0, Math.min(1, startVolume + volumeDelta * progress));

        if (currentStep >= steps) {
          clearInterval(interval);
          resolve();
        }
      }, stepDuration);
    });
  }

  stopAll(): void {
    DebugLogger.info('AudioController', `Stopping all audio (${this.activeAudio.size} tracks)`);
    for (const [path] of this.activeAudio.entries()) {
      this.fadeOutAudio(path);
    }
  }
}
