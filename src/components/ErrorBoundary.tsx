import React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-white min-h-screen w-full flex items-center justify-center p-6">
          <div className="max-w-lg w-full">
            <Alert className="border-blue-200 bg-blue-50">
              <AlertTitle className="font-semibold text-blue-900">Something went wrong</AlertTitle>
              <AlertDescription className="text-blue-800">
                <p className="mb-4">An unexpected error occurred. Please try reloading the page.</p>
                <Button onClick={this.handleReload} className="bg-[#1877F2] hover:bg-blue-600 text-white">
                  Reload
                </Button>
              </AlertDescription>
            </Alert>
          </div>
        </div>
      );
    }

    return this.props.children as React.ReactElement;
  }
}
