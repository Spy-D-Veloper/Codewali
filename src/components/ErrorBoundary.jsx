import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4">
          <div className="max-w-2xl w-full bg-gradient-to-br from-deepPurple to-background border-2 border-primary/30 rounded-2xl p-8 text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h1 className="text-3xl font-bold text-primary mb-4">Oops! Something went wrong</h1>
            <p className="text-gray-300 mb-6">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-red-300 font-mono">
                {this.state.error?.toString()}
              </p>
            </div>

            <div className="text-left bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-6">
              <h3 className="text-yellow-400 font-bold mb-2">Common Fixes:</h3>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>✓ Check if <code className="bg-black/30 px-2 py-1 rounded">.env</code> file exists</li>
                <li>✓ Verify Firebase credentials are correct</li>
                <li>✓ Run <code className="bg-black/30 px-2 py-1 rounded">npm install</code></li>
                <li>✓ Clear browser cache and reload</li>
              </ul>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-primary to-secondary text-background font-bold py-3 px-8 rounded-full hover:scale-105 transition-all"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
