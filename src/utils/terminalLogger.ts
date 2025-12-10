// Terminal logger that sends logs to the server console
export class TerminalLogger {
  private static logToServer(level: string, component: string, message: string, data?: any) {
    // Send to server endpoint for terminal logging
    fetch('/api/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level, component, message, data, timestamp: new Date().toISOString() })
    }).catch(() => {
      // Silently fail if server endpoint doesn't exist
    });
  }

  static info(component: string, message: string, data?: any) {
    this.logToServer('INFO', component, message, data);
  }

  static success(component: string, message: string, data?: any) {
    this.logToServer('SUCCESS', component, message, data);
  }

  static warn(component: string, message: string, data?: any) {
    this.logToServer('WARN', component, message, data);
  }

  static error(component: string, message: string, data?: any) {
    this.logToServer('ERROR', component, message, data);
  }
}
