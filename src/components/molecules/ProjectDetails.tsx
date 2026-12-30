import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";

interface ProjectDetailsProps {
  project: Project;
}

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  const { t } = useTranslation();
  const text = `projects.${project.id}`;
  const points = t(`${text}.points`, { returnObjects: true }) as string[];

  return (
    <>
      <p className="text-lg sm:text-[19px]">{t(`${text}.description`)}</p>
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
    </>
  );
}
