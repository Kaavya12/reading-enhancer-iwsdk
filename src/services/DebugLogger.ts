/**
 * DebugLogger - Centralized logging service for Quest debugging
 * Provides both console logging and event emission for visual debug panel
 */

export type LogLevel = 'info' | 'warn' | 'error' | 'success';

export interface LogEntry {
  timestamp: Date;
  level: LogLevel;
  component: string;
  message: string;
}

type LogListener = (entry: LogEntry) => void;

class DebugLoggerService {
  private listeners: LogListener[] = [];
  private maxLogs: number = 100;
  private logs: LogEntry[] = [];

  /**
   * Subscribe to log events (used by DebugPanel)
   */
  subscribe(listener: LogListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  /**
   * Get all current logs
   */
  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  /**
   * Clear all logs
   */
  clear(): void {
    this.logs = [];
    console.clear();
  }

  /**
   * Log an info message
   */
  info(component: string, message: string): void {
    this.log('info', component, message);
  }

  /**
   * Log a warning message
   */
  warn(component: string, message: string): void {
    this.log('warn', component, message);
  }

  /**
   * Log an error message
   */
  error(component: string, message: string): void {
    this.log('error', component, message);
  }

  /**
   * Log a success message
   */
  success(component: string, message: string): void {
    this.log('success', component, message);
  }

  /**
   * Internal logging method
   */
  private log(level: LogLevel, component: string, message: string): void {
    const entry: LogEntry = {
      timestamp: new Date(),
      level,
      component,
      message,
    };

    // Add to logs array
    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift(); // Remove oldest
    }

    // Console output with styling
    const timestamp = entry.timestamp.toISOString().substr(11, 12);
    const prefix = `[${timestamp}] [${component}]`;

    switch (level) {
      case 'info':
        console.log(`%c${prefix} ${message}`, 'color: #3b82f6');
        break;
      case 'warn':
        console.warn(`%c${prefix} ${message}`, 'color: #f59e0b');
        break;
      case 'error':
        console.error(`%c${prefix} ${message}`, 'color: #ef4444');
        break;
      case 'success':
        console.log(`%c${prefix} ${message}`, 'color: #10b981');
        break;
    }

    // Notify subscribers
    this.listeners.forEach(listener => listener(entry));
  }
}

// Export singleton instance
export const DebugLogger = new DebugLoggerService();
