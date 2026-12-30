import { useTranslation } from "react-i18next";

const SECTIONS = ["tools", "work", "about", "contact"] as const;
const LINK = "py-2.5 underline-offset-4 hover:underline";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const other = i18n.resolvedLanguage === "es" ? "en" : "es";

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
          onClick={() => void i18n.changeLanguage(other)}
          className="cursor-pointer py-2.5 underline underline-offset-4">
          {other === "es" ? "Español" : "English"}
        </button>
      </div>
    </nav>
  );
}
