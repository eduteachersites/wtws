import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface GlobalErrorHandlerProps {
  message?: string;
}

export default function GlobalErrorHandler({ message = "A platform error occurred. Some features may be temporarily unavailable." }: GlobalErrorHandlerProps = {}) {
  const [infraDown, setInfraDown] = useState(false);
  const [detail, setDetail] = useState<string | null>(null);

  useEffect(() => {
    const onError = (event: ErrorEvent) => {
      const msg = String(event?.message || "");
      if (msg.includes("EKS pod not running or not found")) {
        setInfraDown(true);
        setDetail(msg);
        event.preventDefault?.();
        // @ts-ignore
        event.stopImmediatePropagation?.();
      }
    };

    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = String((event?.reason && (event.reason.message || event.reason)) || "");
      if (reason.includes("EKS pod not running or not found")) {
        setInfraDown(true);
        setDetail(reason);
        event.preventDefault?.();
        // @ts-ignore
        event.stopImmediatePropagation?.();
      }
    };

    window.addEventListener("error", onError, true);
    window.addEventListener("unhandledrejection", onRejection, true);
    return () => {
      window.removeEventListener("error", onError, true);
      window.removeEventListener("unhandledrejection", onRejection, true);
    };
  }, []);

  if (!infraDown) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-[#1877F2] text-white shadow-md">
      <div className="mx-auto max-w-screen-xl px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <div className="text-sm">
          <strong className="font-semibold">Service notice:</strong> {message}
          {detail ? <span className="opacity-80"> ({detail})</span> : null}
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => window.location.reload()}
            className="bg-green-500 hover:bg-green-600 text-white"
          >
            Reload
          </Button>
          <Button
            onClick={() => setInfraDown(false)}
            variant="secondary"
            className="bg-white text-[#1877F2] hover:bg-gray-100"
          >
            Dismiss
          </Button>
        </div>
      </div>
    </div>
  );
}