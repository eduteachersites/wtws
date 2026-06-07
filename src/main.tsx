import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import ErrorBoundary from "./components/ErrorBoundary";

// Global non-React handler to surface platform infra errors before React mounts
(function attachInfraBanner() {
  const showBanner = (detail?: string) => {
    if (document.getElementById("infra-banner")) return;
    const bar = document.createElement("div");
    bar.id = "infra-banner";
    bar.style.position = "fixed";
    bar.style.top = "0";
    bar.style.left = "0";
    bar.style.right = "0";
    bar.style.zIndex = "99999";
    bar.style.background = "#1877F2";
    bar.style.color = "#fff";
    bar.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
    bar.style.fontFamily = "system-ui, -apple-system, Segoe UI, Roboto, sans-serif";
    bar.innerHTML = `
      <div style="max-width:1200px;margin:0 auto;padding:10px 16px;display:flex;gap:12px;align-items:center;justify-content:space-between;">
        <div style="font-size:14px;">
          <strong>Service notice:</strong> A platform error occurred. Some features may be temporarily unavailable.
          ${detail ? `<span style="opacity:.85"> (${detail})</span>` : ""}
        </div>
        <div style="display:flex;gap:8px;">
          <button id="infra-reload" style="background:#22c55e;color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer">Reload</button>
          <button id="infra-dismiss" style="background:#fff;color:#1877F2;border:1px solid #e5e7eb;border-radius:6px;padding:6px 10px;cursor:pointer">Dismiss</button>
        </div>
      </div>`;
    document.body.appendChild(bar);
    document.getElementById("infra-reload")?.addEventListener("click", () => window.location.reload());
    document.getElementById("infra-dismiss")?.addEventListener("click", () => bar.remove());
  };

  const match = (msg: string) => msg && msg.includes("EKS pod not running or not found");

  // Filter noisy console outputs for the known infra error
  const origError = console.error;
  const origWarn = console.warn;
  console.error = (...args: any[]) => {
    if (args.some((a) => typeof a === "string" && a.includes("EKS pod not running or not found"))) return;
    try { origError.apply(console, args as any); } catch {}
  };
  console.warn = (...args: any[]) => {
    if (args.some((a) => typeof a === "string" && a.includes("EKS pod not running or not found"))) return;
    try { origWarn.apply(console, args as any); } catch {}
  };

  window.addEventListener("error", (e) => {
    const msg = String((e && (e.message as any)) || "");
    if (match(msg)) {
      showBanner(msg);
      e.preventDefault();
      // @ts-ignore
      e.stopImmediatePropagation?.();
      return;
    }
  }, true);

  window.addEventListener("unhandledrejection", (e: any) => {
    const reason = String((e?.reason && (e.reason.message || e.reason)) || "");
    if (match(reason)) {
      showBanner(reason);
      e.preventDefault();
      // @ts-ignore
      e.stopImmediatePropagation?.();
      return;
    }
  }, true);
})();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);