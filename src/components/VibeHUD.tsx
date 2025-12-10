import React from 'react';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { moodColorMappings } from '../utils/colorMappings';
import { TerminalLogger } from '../utils/terminalLogger';
import './VibeHUD.css';

interface VibeHUDProps {
  sceneAnalysis: SceneAnalysis | null;
}

export const VibeHUD: React.FC<VibeHUDProps> = ({ sceneAnalysis }) => {
  TerminalLogger.info('VIBEHUD.TSX', 'Component rendered', { hasAnalysis: !!sceneAnalysis });

  if (!sceneAnalysis) {
    TerminalLogger.info('VIBEHUD.TSX', 'No scene analysis - showing "Analyzing..."');
    return (
      <div className="vibe-hud">
        <div className="vibe-indicator waiting">
          <div className="vibe-mood">Analyzing...</div>
        </div>
      </div>
    );
  }

  TerminalLogger.success('VIBEHUD.TSX', `Showing scene analysis: ${sceneAnalysis.mood}`);

  const colorMapping = moodColorMappings[sceneAnalysis.mood];
  const primaryColor = colorMapping?.primary || { r: 150, g: 150, b: 150 };

  const moodEmojis: Record<string, string> = {
    tense: '⚡',
    peaceful: '🕊️',
    mysterious: '🔮',
    adventurous: '⚔️',
    romantic: '💕',
    dark: '🌑',
    whimsical: '✨',
  };

  const settingEmojis: Record<string, string> = {
    urban: '🏙️',
    forest: '🌲',
    ocean: '🌊',
    indoor: '🏠',
    space: '🚀',
    fantasy: '🏰',
    historical: '📜',
  };

  const timeEmojis: Record<string, string> = {
    morning: '🌅',
    afternoon: '☀️',
    evening: '🌆',
    night: '🌙',
  };

  const weatherEmojis: Record<string, string> = {
    clear: '☀️',
    rainy: '🌧️',
    stormy: '⛈️',
    snowy: '❄️',
    foggy: '🌫️',
    none: '',
  };

  return (
    <div className="vibe-hud">
      <div
        className="vibe-indicator"
        style={{
          background: `linear-gradient(135deg,
            rgba(${primaryColor.r}, ${primaryColor.g}, ${primaryColor.b}, 0.2),
            rgba(${primaryColor.r}, ${primaryColor.g}, ${primaryColor.b}, 0.4)
          )`,
          borderColor: `rgba(${primaryColor.r}, ${primaryColor.g}, ${primaryColor.b}, 0.6)`,
        }}
      >
        <div className="vibe-header">
          <span className="vibe-label">CURRENT VIBE</span>
        </div>

        <div className="vibe-main">
          <div className="vibe-mood-large">
            <span className="vibe-emoji">{moodEmojis[sceneAnalysis.mood]}</span>
            <span className="vibe-mood-text">{sceneAnalysis.mood.toUpperCase()}</span>
          </div>

          <div className="vibe-intensity">
            <div className="intensity-bar-bg">
              <div
                className="intensity-bar-fill"
                style={{
                  width: `${sceneAnalysis.intensity * 10}%`,
                  backgroundColor: `rgb(${primaryColor.r}, ${primaryColor.g}, ${primaryColor.b})`,
                }}
              />
            </div>
            <span className="intensity-value">{sceneAnalysis.intensity}/10</span>
          </div>
        </div>

        <div className="vibe-details">
          <div className="vibe-detail-item">
            <span className="detail-emoji">{settingEmojis[sceneAnalysis.setting]}</span>
            <span className="detail-text">{sceneAnalysis.setting}</span>
          </div>

          <div className="vibe-detail-item">
            <span className="detail-emoji">{timeEmojis[sceneAnalysis.time_of_day]}</span>
            <span className="detail-text">{sceneAnalysis.time_of_day}</span>
          </div>

          {sceneAnalysis.weather !== 'none' && (
            <div className="vibe-detail-item">
              <span className="detail-emoji">{weatherEmojis[sceneAnalysis.weather]}</span>
              <span className="detail-text">{sceneAnalysis.weather}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
