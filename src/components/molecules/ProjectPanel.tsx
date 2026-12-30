import type { Ref } from "react";
import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";
import { ArrowIcon, CloseIcon } from "../atoms/icons";
import ProjectGallery from "./ProjectGallery";

interface ProjectPanelProps {
  id: string;
  project: Project;
  onClose: () => void;
  ref?: Ref<HTMLElement>;
}

const BUTTON =
  "inline-flex min-h-[50px] items-center gap-2 rounded-[14px] px-[22px] text-lg font-semibold";

export default function ProjectPanel({
  id,
  project,
  onClose,
  ref,
}: ProjectPanelProps) {
  const { t } = useTranslation();
  const text = `projects.${project.id}`;
  const name = t(`${text}.name`);
  const points = t(`${text}.points`, { returnObjects: true }) as string[];

  return (
    <section
      ref={ref}
      id={id}
      aria-label={t("panel.about", { name })}
      className="project-panel col-span-full mx-[clamp(12px,4.5vw,64px)] mb-12 rounded-[20px] bg-white p-[clamp(18px,2.8vw,36px)] text-ink">
      <div className="mb-[22px] flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[clamp(32px,3.6vw,46px)] leading-[1.05] font-semibold tracking-[-0.02em]">
            {name}
          </h3>
          <p className="mt-1.5 text-lg text-muted">{t(`${text}.kind`)}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("panel.close", { name })}
          className="grid size-12 flex-none cursor-pointer place-items-center rounded-[14px] bg-chip hover:bg-line">
          <CloseIcon />
        </button>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-start gap-x-[clamp(28px,4vw,56px)] gap-y-7">
        <div className="min-w-0">
          <ProjectGallery project={project} />
        </div>

        <div className="min-w-0">
          <p className="text-[19px]">{t(`${text}.description`)}</p>
          <ul className="mt-[18px] list-disc pl-[22px] leading-[1.6]">
            {points.map(point => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <h4 className="mt-6 mb-2.5 font-semibold">{t("panel.builtWith")}</h4>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map(tech => (
              <li
                key={tech}
                className="rounded-[9px] bg-chip px-[13px] py-[5px] text-base">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BUTTON} bg-wall text-white hover:bg-wall-dark`}>
                {t(`${text}.open`)}
                <ArrowIcon />
              </a>
            ) : (
              <strong className={`${BUTTON} bg-gold`}>
                {t("panel.onTheWay")}
              </strong>
            )}
            {project.code && (
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BUTTON} inset-ring-2 inset-ring-[#b9c8e8] hover:bg-chip`}>
                {t("panel.code")}
              </a>
            )}
            {project.needsAccount && (
              <span className="text-muted">{t("panel.needsAccount")}</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
