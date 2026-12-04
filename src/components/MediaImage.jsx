import { useState } from "react";

/** Image with a quiet, branded fallback instead of a broken-image icon or URL text. */
const MediaImage = ({ src, alt = "", className = "", fallbackLabel = "Image unavailable", ...props }) => {
  const [imageState, setImageState] = useState({ src, failed: !src });
  const failed = imageState.src === src ? imageState.failed : !src;
  const handleError = () => setImageState({ src, failed: true });

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-950 to-black text-neutral-600 ${className}`}
        role="img"
        aria-label={alt ? `${alt}: ${fallbackLabel}` : fallbackLabel}
      >
        <div className="flex flex-col items-center gap-2 px-3 text-center">
          <svg viewBox="0 0 48 48" aria-hidden="true" className="h-9 w-9 opacity-70" fill="none">
            <rect x="5" y="7" width="38" height="34" rx="5" stroke="currentColor" strokeWidth="2" />
            <circle cx="17" cy="19" r="3.5" stroke="currentColor" strokeWidth="2" />
            <path d="m8 35 11-10 7 6 5-5 9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500">{fallbackLabel}</span>
        </div>
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} onError={handleError} {...props} />;
};

export default MediaImage;
