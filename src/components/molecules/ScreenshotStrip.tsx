import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";

interface ScreenshotStripProps {
  project: Project;
}

/** Screenshots side by side, to swipe through on a phone. */
export default function ScreenshotStrip({ project }: ScreenshotStripProps) {
  const { t } = useTranslation();
  const { gallery, id } = project;
  if (gallery.type === "drawing") return null;

  const captions = t(`projects.${id}.captions`, {
    returnObjects: true,
  }) as string[];
  const isPhones = gallery.type === "phones";

  return (
    <div>
      <div
        role="group"
        aria-label={t("panel.screenshots")}
        tabIndex={0}
        className="flex snap-x snap-mandatory scroll-px-[18px] gap-3 overflow-x-auto px-[18px] [scrollbar-width:none]">
        {gallery.images.map((src, i) => (
          <figure key={src} className="w-min flex-none snap-start">
            <img
              src={src}
              alt={isPhones ? t("panel.screen", { number: i + 1 }) : ""}
              className={`block w-auto max-w-none rounded-xl border border-line ${isPhones ? "h-[min(46dvh,380px)]" : "h-[min(54vw,50dvh,320px)]"}`}
            />
            {!isPhones && (
              <figcaption className="mt-2 text-[15px] leading-[1.35] text-muted">
                {captions[i]}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      {isPhones && (
        <p className="mt-2 px-[18px] text-[15px] text-muted">{captions[0]}</p>
      )}
    </div>
  );
}
