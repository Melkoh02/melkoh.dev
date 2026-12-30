import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";

import type { Picture } from "../../data/projects";

interface ScreenshotProps {
  picture: Picture;
  alt: string;
  className?: string;
  /** How the picture fills its box, when their shapes differ. */
  fit?: string;
  /** For thumbnails, too small to say that the picture is missing. */
  quiet?: boolean;
}

/**
 * A picture that holds its place from the start: a shimmer until it loads,
 * then the picture fades in, or a short message if it can't be loaded.
 */
export default function Screenshot({
  picture,
  alt,
  className = "",
  fit = "object-contain",
  quiet = false,
}: ScreenshotProps) {
  const { t } = useTranslation();
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [wasReady, setWasReady] = useState(false);

  // A picture the browser already has shows at once, without fading in.
  const check = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth) {
      setWasReady(true);
      setState("ready");
    }
  }, []);

  return (
    <span
      style={{ aspectRatio: `${picture.width} / ${picture.height}` }}
      className={`relative block overflow-hidden ${state === "ready" ? "" : "bg-chip"} ${state === "loading" ? "skeleton" : ""} ${className}`}>
      {state === "failed" ? (
        !quiet && (
          <span className="absolute inset-0 grid place-items-center p-3 text-center text-[15px] leading-[1.35] text-muted">
            {t("panel.pictureFailed")}
          </span>
        )
      ) : (
        <img
          ref={check}
          src={picture.src}
          width={picture.width}
          height={picture.height}
          alt={alt}
          onLoad={() => setState("ready")}
          onError={() => setState("failed")}
          className={`absolute inset-0 block h-full w-full ${fit} ${wasReady ? "" : "transition-opacity duration-400 ease-out"} ${state === "ready" ? "" : "opacity-0"}`}
        />
      )}
    </span>
  );
}
