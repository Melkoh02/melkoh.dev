import { useTranslation } from "react-i18next";

import prefersReducedMotion from "../../lib/prefersReducedMotion";

const SECTIONS = ["tools", "work", "about", "contact"] as const;
const LINK =
  "py-2.5 underline decoration-transparent underline-offset-8 transition-[text-decoration-color,text-underline-offset] duration-300 ease-spring hover:decoration-current hover:underline-offset-4";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const other = i18n.resolvedLanguage === "es" ? "en" : "es";

  // All the text changes at once, so let it fade in.
  const changeLanguage = () => {
    void i18n.changeLanguage(other);
    document
      .getElementById("top")
      ?.animate([{ opacity: 0.2 }, { opacity: 1 }], {
        duration: prefersReducedMotion() ? 0 : 400,
        easing: "ease-out",
      });
  };

  return (
    <nav
      aria-label={t("nav.label")}
      className="gutter flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3.5">
      <a href="#top" className="py-2.5 text-xl font-bold">
        Melkoh
      </a>
      <div className="flex flex-wrap items-center gap-x-[clamp(14px,2.2vw,26px)] text-base">
        {SECTIONS.map(id => (
          <a
            key={id}
            href={`#${id}`}
            className={`${LINK} ${id === "tools" || id === "work" ? "max-sm:hidden" : ""}`}>
            {t(`nav.${id}`)}
          </a>
        ))}
        <button
          type="button"
          lang={other}
          onClick={changeLanguage}
          className="cursor-pointer py-2.5 underline underline-offset-4">
          {other === "es" ? "Español" : "English"}
        </button>
      </div>
    </nav>
  );
}
