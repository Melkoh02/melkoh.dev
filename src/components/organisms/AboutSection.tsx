import { useTranslation } from "react-i18next";

import Toolbox from "../atoms/objects/Toolbox";
import SectionTitle from "../atoms/SectionTitle";

const GROUPS = ["frontend", "backend", "tools", "languages"] as const;

export default function AboutSection() {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="gutter grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-x-[72px] gap-y-8 bg-sky py-14 sm:py-[72px] text-ink">
      <Toolbox
        label={t("about.toolboxAlt")}
        className="reveal mx-auto block w-full max-w-[280px] sm:max-w-[480px]"
      />
      <div>
        <SectionTitle>{t("about.title")}</SectionTitle>
        <p className="reveal mt-4 mb-[30px] max-w-[520px] text-[19px]">
          {t("about.description")}
        </p>
        <dl className="grid grid-cols-2 gap-[22px]">
          {GROUPS.map(id => (
            <div key={id} className="reveal">
              <dt className="font-semibold">{t(`about.${id}.title`)}</dt>
              <dd>{t(`about.${id}.items`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
