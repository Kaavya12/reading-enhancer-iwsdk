import { Mood, RGB, ColorGradient } from '../types/SceneAnalysis';

export const moodColorMappings: Record<Mood, ColorGradient> = {
  tense: {
    primary: { r: 120, g: 0, b: 0 },
    secondary: { r: 180, g: 50, b: 0 },
    intensity_multiplier: 1.2,
  },
  peaceful: {
    primary: { r: 80, g: 120, b: 150 },
    secondary: { r: 100, g: 150, b: 120 },
    intensity_multiplier: 1.0,
  },
  mysterious: {
    primary: { r: 60, g: 0, b: 100 },
    secondary: { r: 40, g: 40, b: 90 },
    intensity_multiplier: 1.2,
  },
  adventurous: {
    primary: { r: 150, g: 100, b: 0 },
    secondary: { r: 180, g: 130, b: 20 },
    intensity_multiplier: 1.2,
  },
  romantic: {
    primary: { r: 150, g: 80, b: 100 },
    secondary: { r: 180, g: 100, b: 130 },
    intensity_multiplier: 1.0,
  },
  dark: {
    primary: { r: 20, g: 20, b: 30 },
    secondary: { r: 40, g: 35, b: 50 },
    intensity_multiplier: 1.5,
  },
  whimsical: {
    primary: { r: 140, g: 100, b: 140 },
    secondary: { r: 120, g: 140, b: 160 },
    intensity_multiplier: 0.9,
  },
};

export const rgbToThreeColor = (rgb: RGB): [number, number, number] => {
  return [rgb.r / 255, rgb.g / 255, rgb.b / 255];
};
