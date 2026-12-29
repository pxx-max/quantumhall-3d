"use client";

import React from "react";
import { AlertTriangle, MonitorOff, RefreshCw } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || "Unexpected rendering error.",
    };
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="flex h-full w-full items-center justify-center bg-academic-950 p-6">
          <div className="glass-panel max-w-md rounded-2xl p-6 text-center">
            <AlertTriangle className="mx-auto mb-3 h-10 w-10 text-amber-400" />
            <h2 className="text-lg font-semibold text-slate-100">
              3D Classroom Viewport Paused
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: "" })}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-200 ring-1 ring-cyan-400/40 hover:bg-cyan-500/30"
            >
              <RefreshCw className="h-4 w-4" />
              Reload 3D Scene
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function WebGLFallbackView({
  slideTitle,
  subtitle,
  children,
}: {
  slideTitle: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-academic-950 via-academic-900 to-slate-950 p-6 pt-20 pb-24">
      <div className="glass-panel w-full max-w-3xl rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-3 border-b border-slate-700/60 pb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30">
            <MonitorOff className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              2D Smartboard Fallback Mode (Low-Power / No WebGL)
            </p>
            <h2 className="text-lg font-bold text-white">{slideTitle}</h2>
            <p className="text-xs text-slate-400">{subtitle}</p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
