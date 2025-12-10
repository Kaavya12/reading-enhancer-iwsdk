import { Plugin } from 'vite';

export function terminalLogPlugin(): Plugin {
  return {
    name: 'terminal-log',
    configureServer(server) {
      server.middlewares.use('/api/log', async (req, res) => {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk.toString();
          });
          req.on('end', () => {
            try {
              const log = JSON.parse(body);
              const timestamp = new Date(log.timestamp).toLocaleTimeString();

              // Color codes for terminal
              const colors = {
                INFO: '\x1b[36m',     // Cyan
                SUCCESS: '\x1b[32m',  // Green
                WARN: '\x1b[33m',     // Yellow
                ERROR: '\x1b[31m',    // Red
                RESET: '\x1b[0m'
              };

              const color = colors[log.level as keyof typeof colors] || colors.INFO;
              const icon = {
                INFO: '🔵',
                SUCCESS: '🟢',
                WARN: '🟡',
                ERROR: '🔴'
              }[log.level] || '⚪';

              console.log(
                `${color}${icon} [${timestamp}] [${log.component}] ${log.message}${colors.RESET}`
              );

              if (log.data) {
                console.log(`${color}   Data:${colors.RESET}`, log.data);
              }
            } catch (e) {
              console.error('Failed to parse log:', e);
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true }));
          });
        } else {
          res.writeHead(405);
          res.end();
        }
      });
    }
  };
}
