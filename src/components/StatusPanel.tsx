import { SceneAnalysis } from '../types/SceneAnalysis';
import { TerminalLogger } from '../utils/terminalLogger';
import './StatusPanel.css';

interface StatusPanelProps {
  sceneAnalysis: SceneAnalysis | null;
  isVisible: boolean;
  onToggle: () => void;
  onRefresh: () => void;
}

export function StatusPanel({ sceneAnalysis, isVisible, onToggle, onRefresh }: StatusPanelProps) {
  TerminalLogger.info('STATUSPANEL.TSX', `Component rendered - visible: ${isVisible}`, { hasAnalysis: !!sceneAnalysis });

  return (
    <>
      <button className="toggle-status-btn" onClick={onToggle} title="Toggle Status Panel">
        {isVisible ? '×' : 'ℹ'}
      </button>

      {isVisible && (
        <div className="status-panel">
          <div className="status-header">
            <h3>Scene Analysis</h3>
            <button className="refresh-btn" onClick={onRefresh} title="Refresh Scene">
              ↻
            </button>
          </div>

          {sceneAnalysis ? (
            <div className="status-content">
              <div className="status-item">
                <span className="label">Mood:</span>
                <span className="value mood-badge" data-mood={sceneAnalysis.mood}>
                  {sceneAnalysis.mood}
                </span>
              </div>

              <div className="status-item">
                <span className="label">Setting:</span>
                <span className="value">{sceneAnalysis.setting}</span>
              </div>

              <div className="status-item">
                <span className="label">Time:</span>
                <span className="value">{sceneAnalysis.time_of_day}</span>
              </div>

              <div className="status-item">
                <span className="label">Weather:</span>
                <span className="value">{sceneAnalysis.weather}</span>
              </div>

              <div className="status-item">
                <span className="label">Intensity:</span>
                <span className="value">
                  <div className="intensity-bar">
                    <div
                      className="intensity-fill"
                      style={{ width: `${sceneAnalysis.intensity * 10}%` }}
                    />
                  </div>
                  {sceneAnalysis.intensity}/10
                </span>
              </div>

              {sceneAnalysis.detected_text_snippet && (
                <div className="status-item text-snippet">
                  <span className="label">Detected Text:</span>
                  <span className="value snippet">{sceneAnalysis.detected_text_snippet}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="status-loading">
              <p>Waiting for first analysis...</p>
              <p className="hint">Point camera at book text</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
