import { useState } from "react";
import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";

interface ProjectGalleryProps {
  project: Project;
}

const FRAME = "aspect-[16/10] overflow-hidden rounded-xl";
const CAPTION = "mt-2.5 text-[15px] text-muted";

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const { gallery, tint, id } = project;
  const captions = t(`projects.${id}.captions`, {
    returnObjects: true,
  }) as string[];
  const background = { backgroundColor: tint };

  if (gallery.type === "drawing") {
    const { Drawing } = gallery;
    return (
      <figure>
        <div className={`${FRAME} grid p-[18px]`} style={background}>
          <Drawing label={captions[0]} />
        </div>
        <figcaption className={CAPTION}>{captions[0]}</figcaption>
      </figure>
    );
  }

  if (gallery.type === "phones") {
    return (
      <figure>
        <div
          className={`${FRAME} flex items-center justify-center gap-[4%] p-4`}
          style={background}>
          {gallery.images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={t("panel.screen", { number: i + 1 })}
              className="block h-full max-w-[31%] min-w-0 rounded-[10px] object-contain"
            />
          ))}
        </div>
        <figcaption className={CAPTION}>{captions[0]}</figcaption>
      </figure>
    );
  }

  return (
    <div>
      <div className={FRAME} style={background}>
        <img
          src={gallery.images[current]}
          alt={captions[current]}
          className="block h-full w-full object-contain"
        />
      </div>
      <div className="mt-3 flex gap-2.5">
        {gallery.images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={t("panel.show", { caption: captions[i] })}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            style={background}
            className="h-[65px] w-[104px] cursor-pointer overflow-hidden rounded-[10px] border-3 border-line aria-pressed:border-wall">
            <img
              src={src}
              alt=""
              className="block h-full w-full object-cover object-top"
            />
          </button>
        ))}
      </div>
      <p className={CAPTION}>{captions[current]}</p>
    </div>
  );
}
