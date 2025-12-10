import { SceneAnalysis, Mood } from '../types/SceneAnalysis';
import { DebugLogger } from './DebugLogger';

export interface ModelConfigItem {
  file: string;
  position: [number, number, number];
  scale: number;
  rotation: [number, number, number];
}

export interface ModelConfig {
  [mood: string]: ModelConfigItem[];
}

export interface ActiveModel {
  mood: Mood;
  models: ModelConfigItem[];
}

export class ModelController {
  private modelConfig: ModelConfig | null = null;
  private currentMood: Mood | null = null;

  constructor() {
    DebugLogger.info('ModelController', 'Initializing model controller');
    this.loadModelConfig();
  }

  private async loadModelConfig(): Promise<void> {
    try {
      DebugLogger.info('ModelController', 'Loading model-config.json...');
      const response = await fetch('/assets/models/model-config.json');

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      this.modelConfig = await response.json();

      if (this.modelConfig) {
        const totalModels = Object.values(this.modelConfig).flat().length;
        DebugLogger.success('ModelController', `Config loaded: ${totalModels} models mapped`);
      }
    } catch (error) {
      DebugLogger.error('ModelController', `Config load failed: ${error}`);
      this.modelConfig = null;
    }
  }

  getModelsForMood(mood: Mood): ModelConfigItem[] {
    if (!this.modelConfig) {
      DebugLogger.warn('ModelController', 'Model config not loaded yet');
      return [];
    }

    const models = this.modelConfig[mood] || [];

    if (models.length === 0) {
      DebugLogger.warn('ModelController', `No models configured for mood: ${mood}`);
      return [];
    }

    DebugLogger.info('ModelController', `Found ${models.length} models for mood: ${mood}`);
    return models.map(model => ({
      ...model,
      file: `/assets/models/${mood}/${model.file}`
    }));
  }

  shouldUpdateModels(newMood: Mood): boolean {
    if (this.currentMood === null) {
      this.currentMood = newMood;
      return true;
    }

    if (this.currentMood !== newMood) {
      DebugLogger.info('ModelController', `Mood changed: ${this.currentMood} → ${newMood}`);
      this.currentMood = newMood;
      return true;
    }

    return false;
  }

  getCurrentMood(): Mood | null {
    return this.currentMood;
  }
}
