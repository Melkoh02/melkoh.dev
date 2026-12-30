import { useState } from "react";
import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";
import Screenshot from "../atoms/Screenshot";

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

  if (gallery.type === "phones") {
    return (
      <figure>
        <div
          className={`${FRAME} flex items-center justify-center gap-[4%] p-4`}
          style={background}>
          {gallery.images.map((picture, i) => (
            <Screenshot
              key={picture.src}
              picture={picture}
              alt={t("panel.screen", { number: i + 1 })}
              className="h-full max-w-[31%] min-w-0 rounded-[10px]"
            />
          ))}
        </div>
        <figcaption className={CAPTION}>{captions[0]}</figcaption>
      </figure>
    );
  }

  return (
    <div>
      <div className={`${FRAME} relative`} style={background}>
        {gallery.images.map((picture, i) => (
          <div
            key={picture.src}
            aria-hidden={i !== current}
            className={`absolute inset-0 flex justify-center transition-[opacity,scale] duration-350 ease-glide ${i === current ? "" : "scale-[1.03] opacity-0"}`}>
            <Screenshot
              picture={picture}
              alt={captions[i]}
              className="h-full max-w-full"
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2.5">
        {gallery.images.map((picture, i) => (
          <button
            key={picture.src}
            type="button"
            aria-label={t("panel.show", { caption: captions[i] })}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            style={background}
            className="press h-[65px] w-[104px] cursor-pointer overflow-hidden rounded-[10px] border-3 border-line aria-pressed:border-wall">
            <Screenshot
              picture={picture}
              alt=""
              fit="object-cover object-top"
              className="h-full w-full"
              quiet
            />
          </button>
        ))}
      </div>
      <p className={CAPTION}>{captions[current]}</p>
    </div>
  );
}
