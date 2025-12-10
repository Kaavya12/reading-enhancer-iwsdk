import { useState, useEffect } from 'react';
import { ARScene } from './components/ARScene';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TerminalLogger } from './utils/terminalLogger';
import './App.css';

function App() {
  const [apiKey, setApiKey] = useState<string>('');
  const [isConfigured, setIsConfigured] = useState(false);

  TerminalLogger.info('APP.TSX', 'Component mounted/rendered');
  TerminalLogger.info('APP.TSX', `isConfigured: ${isConfigured}, apiKey length: ${apiKey.length}`);

  useEffect(() => {
    TerminalLogger.info('APP.TSX', 'useEffect running - checking for API key');
    // Check for API key in environment or localStorage
    const envApiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    const storedApiKey = localStorage.getItem('anthropic_api_key');

    TerminalLogger.info('APP.TSX', `envApiKey exists: ${!!envApiKey}, storedApiKey exists: ${!!storedApiKey}`);

    if (envApiKey) {
      TerminalLogger.success('APP.TSX', 'Using environment API key');
      setApiKey(envApiKey);
      setIsConfigured(true);
    } else if (storedApiKey) {
      TerminalLogger.success('APP.TSX', 'Using stored API key');
      setApiKey(storedApiKey);
      setIsConfigured(true);
    } else {
      TerminalLogger.warn('APP.TSX', 'No API key found - showing config screen');
    }
  }, []);

  const handleApiKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    TerminalLogger.info('APP.TSX', 'API key submitted');
    if (apiKey.trim()) {
      TerminalLogger.success('APP.TSX', 'Saving API key to localStorage');
      localStorage.setItem('anthropic_api_key', apiKey);
      setIsConfigured(true);
    } else {
      TerminalLogger.warn('APP.TSX', 'API key is empty - not saving');
    }
  };

  if (!isConfigured) {
    TerminalLogger.info('APP.TSX', 'Rendering config screen');
    return (
      <div className="config-screen">
        <div className="config-container">
          <h1>AR Reading Enhancement</h1>
          <p>Please enter your Anthropic API key to continue</p>
          <form onSubmit={handleApiKeySubmit}>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-..."
              className="api-key-input"
            />
            <button type="submit" className="submit-button">
              Start Experience
            </button>
          </form>
          <p className="help-text">
            Get your API key from{' '}
            <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer">
              console.anthropic.com
            </a>
          </p>
        </div>
      </div>
    );
  }

  TerminalLogger.success('APP.TSX', 'Rendering ARScene with apiKey');
  return (
    <ErrorBoundary>
      <ARScene apiKey={apiKey} />
    </ErrorBoundary>
  );
}

export default App;
