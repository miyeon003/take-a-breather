import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#2F2A24] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#EAE2D3] rounded-3xl p-8 text-center space-y-4">
            <h1 className="font-display text-2xl">잠시 화면이 멈췄어요</h1>
            <p className="text-sm text-[#6E665C] leading-relaxed">
              페이지를 새로고침하면 다시 편하게 이어갈 수 있어요.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6B8B74] text-white text-sm font-medium hover:bg-[#5B7963] transition-colors"
            >
              다시 불러오기
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}
