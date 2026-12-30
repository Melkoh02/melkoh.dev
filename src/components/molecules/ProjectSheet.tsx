import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import type { Project } from "../../data/projects";
import CloseButton from "../atoms/CloseButton";
import ProjectDetails from "./ProjectDetails";
import ProjectLinks from "./ProjectLinks";
import ScreenshotStrip from "./ScreenshotStrip";

interface ProjectSheetProps {
  project: Project;
  onClose: () => void;
}

/**
 * Details of a project on a phone: a sheet over the shelf, with the name and
 * the links always in reach while the rest scrolls.
 */
export default function ProjectSheet({ project, onClose }: ProjectSheetProps) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);
  const name = t(`projects.${project.id}.name`);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  // Slides out before it really closes. With reduced motion there is no
  // animation to wait for, so it closes at once.
  const close = async () => {
    const dialog = ref.current;
    if (!dialog?.open || "closing" in dialog.dataset) return;
    dialog.dataset.closing = "";
    await Promise.allSettled(dialog.getAnimations().map(a => a.finished));
    dialog.close();
  };

  return (
    <dialog
      ref={ref}
      aria-label={t("panel.about", { name })}
      onClose={onClose}
      onCancel={e => {
        // The Escape key, or the back gesture on Android.
        e.preventDefault();
        void close();
      }}
      onClick={e => {
        // Only the backdrop counts as the dialog itself.
        if (e.target === e.currentTarget) void close();
      }}
      className="project-sheet mx-0 mt-auto mb-0 max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-white text-ink">
      <div className="flex max-h-[92dvh] flex-col">
        <div className="flex items-start justify-between gap-4 px-[18px] pt-[18px] pb-3.5">
          <div>
            <h3 className="text-[30px] leading-[1.05] font-semibold tracking-[-0.02em]">
              {name}
            </h3>
            <p className="mt-1 text-muted">
              {t(`projects.${project.id}.kind`)}
            </p>
          </div>
          <CloseButton
            label={t("panel.close", { name })}
            onClick={() => void close()}
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6">
          <ScreenshotStrip project={project} />
          <div className="px-[18px] pt-5">
            <ProjectDetails project={project} />
          </div>
        </div>

        <div className="border-t border-line px-[18px] pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
          <ProjectLinks project={project} />
        </div>
      </div>
    </dialog>
  );
}
