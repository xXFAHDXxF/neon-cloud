import { Component, StrictMode, type ErrorInfo, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/main.css";
import App from "./App";

interface BoundaryState {
  hasError: boolean;
  message: string;
}

class ErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { hasError: true, message: error?.message || "حدث خطأ غير متوقع." };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled visually via fallback card below.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#040406] p-6 text-center text-[#f4f4f7]">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0d0e17]/90 p-8 shadow-2xl">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-[#ff2d95]/30 bg-[#ff2d95]/10 text-2xl text-[#ff2d95]">
              !
            </div>
            <h1 className="font-display text-xl font-bold">حدث خطأ غير متوقع</h1>
            <p className="mt-2 text-sm leading-7 text-[#a1a1af]">
              واجهت الواجهة مشكلة مؤقتة. أعد تحميل الصفحة للمتابعة بأمان.
            </p>
            {this.state.message && (
              <p className="mt-3 break-words rounded-xl border border-white/10 bg-black/40 px-3 py-2 font-mono text-xs text-[#ff8fb8]" dir="ltr">
                {this.state.message.slice(0, 180)}
              </p>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-l from-[#ff2d95] via-[#a855f7] to-[#00f0ff] px-6 text-sm font-bold text-[#05040a]"
            >
              إعادة تحميل البوابة
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
