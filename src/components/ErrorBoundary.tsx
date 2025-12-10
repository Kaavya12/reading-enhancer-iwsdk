import { Component, ReactNode } from 'react';
import './ErrorBoundary.css';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: any;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(_error: Error): Partial<State> {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-container">
            <h1>Oops! Something went wrong</h1>
            <p className="error-message">
              The AR Reading Enhancement app encountered an unexpected error.
            </p>

            {this.state.error && (
              <details className="error-details">
                <summary>Error Details</summary>
                <pre className="error-stack">
                  <strong>{this.state.error.toString()}</strong>
                  {this.state.errorInfo && (
                    <>
                      {'\n\n'}
                      {this.state.errorInfo.componentStack}
                    </>
                  )}
                </pre>
              </details>
            )}

            <div className="error-actions">
              <button className="retry-button" onClick={this.handleReset}>
                Try Again
              </button>
              <button className="reload-button" onClick={() => window.location.reload()}>
                Reload App
              </button>
            </div>

            <p className="error-help">
              If this problem persists, try:
              <ul>
                <li>Checking your camera permissions</li>
                <li>Verifying your API key is correct</li>
                <li>Clearing your browser cache</li>
                <li>Using a different browser</li>
              </ul>
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
