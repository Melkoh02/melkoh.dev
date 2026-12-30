import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { TOOLS, WORK, type Project } from "../../data/projects";
import useMediaQuery from "../../lib/hooks/useMediaQuery";
import SectionTitle from "../atoms/SectionTitle";
import ProjectPanel from "../molecules/ProjectPanel";
import ProjectSheet from "../molecules/ProjectSheet";
import ShelfButton from "../molecules/ShelfButton";

const MARGIN = 16;
// Phones, upright or on their side.
const PHONE = "(max-width: 639px), (max-height: 500px)";
const buttonId = (id: string) => `shelf-${id}`;
const panelId = (id: string) => `panel-${id}`;

export default function ProjectShelves() {
  const { t } = useTranslation();
  const isPhone = useMediaQuery(PHONE);
  const [openId, setOpenId] = useState<string | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  const tapped = useRef<{ button: HTMLElement; top: number } | null>(null);

  // Opening a project closes the one before it, which can move the page. Keep
  // the tapped object where it was, then bring as much of its panel into view
  // as fits without losing the object.
  useLayoutEffect(() => {
    if (!tapped.current) return;
    const { button, top } = tapped.current;
    tapped.current = null;

    const moved = button.getBoundingClientRect().top - top;
    if (moved) window.scrollBy({ top: moved, behavior: "instant" });

    if (!panelRef.current) return;
    const hidden =
      panelRef.current.getBoundingClientRect().bottom +
      MARGIN -
      window.innerHeight;
    const room = button.getBoundingClientRect().top - MARGIN;
    const distance = Math.min(hidden, room);
    if (distance > 0) window.scrollBy({ top: distance });
  }, [openId]);

  const openProject = [...TOOLS, ...WORK].find(({ id }) => id === openId);

  const toggle = (id: string) => {
    const button = document.getElementById(buttonId(id));
    if (button) {
      tapped.current = { button, top: button.getBoundingClientRect().top };
    }
    setOpenId(current => (current === id ? null : id));
  };

  const close = (id: string) => {
    setOpenId(null);
    document.getElementById(buttonId(id))?.focus({ preventScroll: true });
  };

  const renderShelf = (projects: Project[], columns: string, start: number) => (
    <div className={`grid grid-flow-dense max-sm:gap-y-7 ${columns}`}>
      {projects.map((project, i) => (
        <Fragment key={project.id}>
          <ShelfButton
            id={buttonId(project.id)}
            panelId={panelId(project.id)}
            project={project}
            isPhone={isPhone}
            isOpen={openId === project.id}
            delay={start + i * 1.4}
            onClick={() => toggle(project.id)}
          />
          {!isPhone && openId === project.id && (
            <ProjectPanel
              ref={panelRef}
              id={panelId(project.id)}
              project={project}
              onClose={() => close(project.id)}
            />
          )}
        </Fragment>
      ))}
    </div>
  );

  return (
    <>
      <section
        id="tools"
        aria-label={t("nav.tools")}
        className="pt-[clamp(28px,5vw,72px)]">
        {renderShelf(
          TOOLS,
          "grid-cols-3 lg:grid-cols-6 sm:[@media(max-height:500px)]:grid-cols-6",
          0,
        )}
      </section>
      <section id="work" className="pt-12 pb-7 max-sm:pb-12">
        <div className="gutter pb-7 sm:pb-11">
          <SectionTitle>{t("work.title")}</SectionTitle>
        </div>
        {renderShelf(WORK, "grid-cols-3", 0.7)}
      </section>
      {isPhone && openProject && (
        <ProjectSheet
          key={openProject.id}
          project={openProject}
          onClose={() => setOpenId(null)}
        />
      )}
    </>
  );
}
