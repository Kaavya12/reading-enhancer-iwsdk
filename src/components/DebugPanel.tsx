import React, { useEffect, useState, useRef } from 'react';
import { DebugLogger, LogEntry } from '../services/DebugLogger';
import { TerminalLogger } from '../utils/terminalLogger';
import './DebugPanel.css';

interface DebugPanelProps {
  isVisible: boolean;
  onToggle: () => void;
}

export const DebugPanel: React.FC<DebugPanelProps> = ({ isVisible, onToggle }) => {
  TerminalLogger.info('DEBUGPANEL.TSX', `Component rendered - visible: ${isVisible}`);

  const [logs, setLogs] = useState<LogEntry[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Subscribe to logger
    const unsubscribe = DebugLogger.subscribe((entry) => {
      setLogs((prevLogs) => [...prevLogs, entry]);
    });

    // Load existing logs
    setLogs(DebugLogger.getLogs());

    return unsubscribe;
  }, []);

  // Auto-scroll to bottom when new logs arrive
  useEffect(() => {
    if (isVisible && logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isVisible]);

  const handleClear = () => {
    DebugLogger.clear();
    setLogs([]);
  };

  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const ms = String(date.getMilliseconds()).padStart(3, '0');
    return `${hours}:${minutes}:${seconds}.${ms}`;
  };

  if (!isVisible) {
    return (
      <button className="debug-toggle-btn" onClick={onToggle} title="Show Debug Logs">
        🐛
      </button>
    );
  }

  TerminalLogger.info('DEBUGPANEL.TSX', `Rendering full panel with ${logs.length} logs`);
  return (
    <div className="debug-panel">
      <div className="debug-header">
        <span className="debug-title">🐛 Debug Logs</span>
        <div className="debug-controls">
          <button onClick={handleClear} className="debug-clear-btn" title="Clear logs">
            🗑️
          </button>
          <button onClick={onToggle} className="debug-close-btn" title="Hide debug panel">
            ✕
          </button>
        </div>
      </div>

      <div className="debug-logs">
        {logs.length === 0 ? (
          <div className="debug-empty">No logs yet...</div>
        ) : (
          logs.map((log, index) => (
            <div key={index} className={`debug-log-entry debug-log-${log.level}`}>
              <span className="debug-log-time">{formatTime(log.timestamp)}</span>
              <span className="debug-log-component">[{log.component}]</span>
              <span className="debug-log-message">{log.message}</span>
            </div>
          ))
        )}
        <div ref={logsEndRef} />
      </div>
    </div>
  );
};
