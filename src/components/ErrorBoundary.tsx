import React from 'react';

import { ErrorState } from './StateViews';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  /** Shown above the error message in the fallback UI. */
  title?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * App-level boundary. The workspace wraps your starter code in one of these,
 * so a crash in your code shows a fallback instead of a red screen.
 * Error boundaries must still be class components: there is no hook equivalent.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.warn('ErrorBoundary caught an error', error, info.componentStack);
  }

  private handleReset = () => {
    this.setState({ error: null });
    this.props.onReset?.();
  };

  render() {
    if (this.state.error) {
      return (
        <ErrorState
          title={this.props.title ?? 'This screen crashed'}
          message={this.state.error.message}
          onRetry={this.handleReset}
        />
      );
    }
    return this.props.children;
  }
}
