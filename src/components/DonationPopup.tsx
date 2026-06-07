import { useEffect, useState } from "react";
import { Heart, X } from "lucide-react";

const POPUP_SESSION_KEY = "wtws-donation-popup-shown";
const DELAY_MS = 10 * 60 * 1000; // 10 minutes
const LOCK_SECONDS = 8; // seconds before user can dismiss

export default function DonationPopup() {
  const [visible, setVisible] = useState(false);
  const [canClose, setCanClose] = useState(false);
  const [countdown, setCountdown] = useState(LOCK_SECONDS);

  useEffect(() => {
    // Only show once per browser session
    if (sessionStorage.getItem(POPUP_SESSION_KEY)) return;

    const showTimer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem(POPUP_SESSION_KEY, "1");

      // Start countdown
      let secs = LOCK_SECONDS;
      const interval = setInterval(() => {
        secs -= 1;
        setCountdown(secs);
        if (secs <= 0) {
          clearInterval(interval);
          setCanClose(true);
        }
      }, 1000);
    }, DELAY_MS);

    return () => clearTimeout(showTimer);
  }, []);

  if (!visible) return null;

  return (
    // Backdrop — pointer-events:none on backdrop if locked so clicks pass through? No — we BLOCK dismissal via backdrop click when locked
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={canClose ? () => setVisible(false) : undefined}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-[80vw] max-w-2xl mx-auto p-10 flex flex-col items-center text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        {canClose ? (
          <button
            onClick={() => setVisible(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        ) : (
          <div className="absolute top-4 right-4 flex items-center gap-1 text-sm font-semibold text-gray-400 select-none">
            <X className="w-5 h-5 opacity-30" />
            <span className="tabular-nums">{countdown}s</span>
          </div>
        )}

        {/* Icon */}
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100">
          <Heart className="w-8 h-8 text-rose-500 fill-rose-400" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Support Local Storage Apps
        </h2>
        <p className="text-lg font-semibold text-[#1877F2] mb-5">
          Keep this website on the internet.
        </p>

        {/* Body */}
        <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-lg">
          If you haven't done so already, please support us by making a donation
          of <strong>$5 or more</strong> to cover the cost of development,
          hosting, and adding new features. Every contribution makes a real
          difference — thank you! 🙏
        </p>

        {/* Big donate button */}
        <a
          href="https://ko-fi.com/nejoapps"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#FF5E5B] hover:bg-[#e54a47] text-white text-xl font-bold px-10 py-4 rounded-full shadow-lg transition-all hover:scale-105 hover:shadow-xl mb-5"
        >
          <Heart className="w-6 h-6 fill-white" />
          Donate on Ko-fi
        </a>

        {canClose && (
          <button
            onClick={() => setVisible(false)}
            className="text-sm text-gray-400 hover:text-gray-600 underline"
          >
            No thanks, maybe later
          </button>
        )}
      </div>
    </div>
  );
}
