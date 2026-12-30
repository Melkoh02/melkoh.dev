import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";

interface ShelfButtonProps {
  id: string;
  panelId: string;
  project: Project;
  isOpen: boolean;
  /** Seconds to wait before the object moves, so they take turns. */
  delay: number;
  onClick: () => void;
}

export default function ShelfButton({
  id,
  panelId,
  project,
  isOpen,
  delay,
  onClick,
}: ShelfButtonProps) {
  const { t } = useTranslation();
  const { ShelfItem } = project;

  return (
    <button
      type="button"
      id={id}
      aria-expanded={isOpen}
      aria-controls={isOpen ? panelId : undefined}
      onClick={onClick}
      style={{ "--delay": `${delay}s` } as CSSProperties}
      className="shelf-button flex w-full cursor-pointer flex-col text-center text-white">
      <span className="block w-full px-2.5">
        <ShelfItem />
      </span>
      <span className="block h-4 w-full bg-wood" />
      <span className="block h-[9px] w-full bg-wood-dark" />
      <span className="block h-3 w-full bg-wall-dark" />
      <span className="block w-full px-3.5 pt-2 pb-3.5">
        <strong className="block text-xl font-bold">
          {t(`projects.${project.id}.name`)}
        </strong>
        <span className="mt-0.5 block text-[15px] leading-[1.4] text-[#d7e1f8]">
          {t(`projects.${project.id}.caption`)}
        </span>
      </span>
      <svg
        viewBox="0 0 40 20"
        width="40"
        height="20"
        aria-hidden="true"
        className="mx-auto mt-auto block flex-none">
        {isOpen ? (
          <path d="M2 20L20 2L38 20Z" fill="#fff" />
        ) : (
          <path
            d="M13 5l7 7 7-7"
            fill="none"
            stroke="#f0bd7c"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}
