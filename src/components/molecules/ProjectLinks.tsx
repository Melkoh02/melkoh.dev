import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";
import { ArrowIcon } from "../atoms/icons";

interface ProjectLinksProps {
  project: Project;
}

const BUTTON =
  "press group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[14px] px-[22px] text-lg font-semibold max-sm:flex-auto max-sm:px-3.5 max-sm:text-[17px]";

export default function ProjectLinks({ project }: ProjectLinksProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 max-sm:gap-x-2.5">
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BUTTON} bg-wall text-white hover:bg-wall-dark`}>
          {t(`projects.${project.id}.open`)}
          <span className="transition-transform duration-300 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowIcon />
          </span>
        </a>
      ) : (
        <strong className={`${BUTTON} pointer-events-none bg-gold`}>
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
        <span className="text-muted max-sm:w-full max-sm:text-center max-sm:text-[15px]">
          {t("panel.needsAccount")}
        </span>
      )}
    </div>
  );
}
