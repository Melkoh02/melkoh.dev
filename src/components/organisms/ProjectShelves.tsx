import {
  Fragment,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";

import { TOOLS, WORK, type Project } from "../../data/projects";
import useMediaQuery from "../../lib/hooks/useMediaQuery";
import prefersReducedMotion from "../../lib/prefersReducedMotion";
import EmptyPlace from "../atoms/EmptyPlace";
import SectionTitle from "../atoms/SectionTitle";
import ProjectPanel from "../molecules/ProjectPanel";
import ProjectSheet from "../molecules/ProjectSheet";
import ShelfButton from "../molecules/ShelfButton";

// Places left on the last shelf of tools: three to a shelf on phones and tablets,
// and five on laptops and phones on their side. Very wide screens fit them all
// on one.
const emptyPlaces = (perShelf: number) =>
  (perShelf - (TOOLS.length % perShelf)) % perShelf;
const EMPTY_OF_THREE = emptyPlaces(3);
const EMPTY_OF_FIVE = emptyPlaces(5);

const MARGIN = 16;
const GLIDE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const LEAVE = "cubic-bezier(0.4, 0, 0.8, 0.6)";
// Phones, upright or on their side.
const PHONE = "(max-width: 639px), (max-height: 500px)";
const buttonId = (id: string) => `shelf-${id}`;
const panelId = (id: string) => `panel-${id}`;

/** Animates the room a panel takes, so what is below slides along with it. */
function resize(panel: HTMLElement, from: number, to: number) {
  const isLeaving = to === 0;
  return panel.animate(
    [
      { height: `${from}px`, overflow: "clip" },
      {
        height: `${to}px`,
        overflow: "clip",
        ...(isLeaving && { opacity: 0 }),
      },
    ],
    {
      duration: prefersReducedMotion() ? 0 : isLeaving ? 260 : 450,
      easing: isLeaving ? LEAVE : GLIDE,
      // Stay closed until React removes the panel.
      fill: isLeaving ? "forwards" : "none",
    },
  );
}

export default function ProjectShelves() {
  const { t } = useTranslation();
  const isPhone = useMediaQuery(PHONE);
  const [openId, setOpenId] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closing = useRef<Animation | null>(null);
  const tapped = useRef<{
    button: HTMLElement;
    top: number;
    /** The panel that was open until now. */
    panel?: DOMRect;
  } | null>(null);

  // Opening a project closes the one before it, which can move the page. Keep
  // the tapped object where it was, then bring as much of its panel into view
  // as fits without losing the object.
  useLayoutEffect(() => {
    if (!tapped.current) return;
    const { button, top, panel: before } = tapped.current;
    tapped.current = null;
    const now = panelRef.current?.getBoundingClientRect();

    const moved = button.getBoundingClientRect().top - top;
    if (moved) window.scrollBy({ top: moved, behavior: "instant" });

    if (!panelRef.current) return;
    const hidden =
      panelRef.current.getBoundingClientRect().bottom - window.innerHeight;
    const room = button.getBoundingClientRect().top - MARGIN;
    const distance = Math.min(hidden, room);
    if (distance > 0) window.scrollBy({ top: distance });

    // Projects on the same shelf share the room, so go from one size to the
    // other instead of closing and opening it.
    const isSamePlace = before && now && Math.abs(before.top - now.top) < 2;
    const { offsetHeight } = panelRef.current;
    resize(panelRef.current, isSamePlace ? before.height : 0, offsetHeight);
  }, [openId]);

  const openProject = [...TOOLS, ...WORK].find(({ id }) => id === openId);

  const collapse = (id: string) => {
    if (!panelRef.current) return setOpenId(null);
    setIsClosing(true);
    const animation = resize(
      panelRef.current,
      panelRef.current.offsetHeight,
      0,
    );
    closing.current = animation;
    animation.onfinish = () => {
      closing.current = null;
      setIsClosing(false);
      setOpenId(current => (current === id ? null : current));
    };
  };

  const toggle = (id: string) => {
    if (openId === id && !isClosing) return collapse(id);

    // Measured before stopping a panel that is on its way out.
    const panel = panelRef.current?.getBoundingClientRect();
    closing.current?.cancel();
    closing.current = null;
    setIsClosing(false);

    if (openId === id) {
      // Tapped again while closing: open it back up from where it is.
      if (panelRef.current && panel) {
        resize(panelRef.current, panel.height, panelRef.current.offsetHeight);
      }
      return;
    }

    const button = document.getElementById(buttonId(id));
    if (button) {
      const { top } = button.getBoundingClientRect();
      tapped.current = { button, top, panel };
    }
    setOpenId(id);
  };

  const close = (id: string) => {
    collapse(id);
    document.getElementById(buttonId(id))?.focus({ preventScroll: true });
  };

  const renderShelf = (
    projects: Project[],
    columns: string,
    start: number,
    after?: ReactNode,
  ) => (
    <div className={`grid grid-flow-dense max-sm:gap-y-7 ${columns}`}>
      {projects.map((project, i) => (
        <Fragment key={project.id}>
          <ShelfButton
            id={buttonId(project.id)}
            panelId={panelId(project.id)}
            project={project}
            isPhone={isPhone}
            isOpen={openId === project.id && !isClosing}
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
      {after}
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
          "grid-cols-3 lg:grid-cols-5 2xl:grid-cols-9 sm:max-lg:[@media(max-height:500px)]:grid-cols-5",
          0,
          Array.from(
            { length: Math.max(EMPTY_OF_THREE, EMPTY_OF_FIVE) },
            (_, i) => (
              <EmptyPlace
                key={i}
                className={`2xl:hidden ${i < EMPTY_OF_THREE ? "" : "hidden"} ${i < EMPTY_OF_FIVE ? "lg:block sm:max-lg:[@media(max-height:500px)]:block" : "lg:hidden sm:max-lg:[@media(max-height:500px)]:hidden"}`}
              />
            ),
          ),
        )}
      </section>
      <section id="work" className="pt-12 pb-7 max-sm:pb-12">
        <div className="gutter pb-7 sm:pb-11">
          <SectionTitle>{t("work.title")}</SectionTitle>
        </div>
        {renderShelf(WORK, "grid-cols-2", 0.7)}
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
