import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";
import Screenshot from "../atoms/Screenshot";

interface ScreenshotStripProps {
  project: Project;
}

/** Screenshots side by side, to swipe through on a phone. */
export default function ScreenshotStrip({ project }: ScreenshotStripProps) {
  const { t } = useTranslation();
  const { gallery, id } = project;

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
        className={`flex snap-x snap-mandatory scroll-px-[18px] gap-3 overflow-x-auto px-[18px] [scrollbar-width:none] ${isPhones ? "[--height:min(46dvh,380px)]" : "[--height:min(54vw,50dvh,320px)]"}`}>
        {gallery.images.map((picture, i) => (
          <figure
            key={picture.src}
            // Known before the picture loads, so nothing moves when it does.
            style={{
              width: `calc(var(--height) * ${picture.width / picture.height})`,
            }}
            className="flex-none snap-start">
            <Screenshot
              picture={picture}
              alt={isPhones ? t("panel.screen", { number: i + 1 }) : ""}
              className="rounded-xl border border-line"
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
