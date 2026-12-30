import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";
import preloadPictures from "../../lib/preloadPictures";

interface ShelfButtonProps {
  id: string;
  panelId: string;
  project: Project;
  /** On a phone the details open in a sheet instead of under the shelf. */
  isPhone: boolean;
  isOpen: boolean;
  /** Seconds to wait before the object moves, so they take turns. */
  delay: number;
  onClick: () => void;
}

export default function ShelfButton({
  id,
  panelId,
  project,
  isPhone,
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
      aria-haspopup={isPhone ? "dialog" : undefined}
      aria-expanded={isPhone ? undefined : isOpen}
      aria-controls={!isPhone && isOpen ? panelId : undefined}
      onClick={onClick}
      onPointerEnter={e => {
        // A finger also "enters" what it scrolls past, so wait for its tap.
        if (e.pointerType === "mouse") preloadPictures(project);
      }}
      onPointerDown={() => preloadPictures(project)}
      onFocus={() => preloadPictures(project)}
      style={{ "--delay": `${delay}s` } as CSSProperties}
      className="shelf-button flex w-full cursor-pointer flex-col text-center text-white">
      <span className="block w-full px-2.5">
        <ShelfItem />
      </span>
      <span className="block h-3 w-full bg-wood sm:h-4" />
      <span className="block h-[7px] w-full sm:h-[9px] bg-wood-dark" />
      <span className="block h-2 w-full bg-wall-dark sm:h-3" />
      <span className="block w-full px-1 pt-2 sm:px-3.5 sm:pb-3.5">
        <strong className="block text-[17px] leading-[1.2] font-bold sm:text-xl sm:leading-normal">
          {t(`projects.${project.id}.name`)}
        </strong>
        <span className="mt-0.5 block text-[15px] leading-[1.25] text-[#d7e1f8] sm:leading-[1.4]">
          {t(`projects.${project.id}.${isPhone ? "shortCaption" : "caption"}`)}
        </span>
      </span>
      <svg
        viewBox="0 0 40 20"
        width="40"
        height="20"
        aria-hidden="true"
        className="mx-auto mt-auto hidden flex-none sm:block">
        <path className="shelf-pointer" d="M2 20L20 2L38 20Z" fill="#fff" />
        <path
          className="shelf-chevron"
          d="M13 5l7 7 7-7"
          fill="none"
          stroke="#f0bd7c"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
