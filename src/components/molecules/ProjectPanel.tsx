import type { Ref } from "react";
import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";
import CloseButton from "../atoms/CloseButton";
import ProjectDetails from "./ProjectDetails";
import ProjectGallery from "./ProjectGallery";
import ProjectLinks from "./ProjectLinks";

interface ProjectPanelProps {
  id: string;
  project: Project;
  onClose: () => void;
  ref?: Ref<HTMLDivElement>;
}

/** Details of a project, opened inside the shelf. Phones use ProjectSheet. */
export default function ProjectPanel({
  id,
  project,
  onClose,
  ref,
}: ProjectPanelProps) {
  const { t } = useTranslation();
  const name = t(`projects.${project.id}.name`);

  return (
    <div ref={ref} className="col-span-full pb-12">
      <section
        id={id}
        aria-label={t("panel.about", { name })}
        className="project-panel mx-[clamp(12px,4.5vw,64px)] rounded-[20px] bg-white p-[clamp(18px,2.8vw,36px)] text-ink">
        <div className="mb-[22px] flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[clamp(32px,3.6vw,46px)] leading-[1.05] font-semibold tracking-[-0.02em]">
              {name}
            </h3>
            <p className="mt-1.5 text-lg text-muted">
              {t(`projects.${project.id}.kind`)}
            </p>
          </div>
          <CloseButton label={t("panel.close", { name })} onClick={onClose} />
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-start gap-x-[clamp(28px,4vw,56px)] gap-y-7">
          <div className="min-w-0">
            <ProjectGallery project={project} />
          </div>
          <div className="min-w-0">
            <ProjectDetails project={project} />
            <div className="mt-7">
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
