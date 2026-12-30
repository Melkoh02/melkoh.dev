import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import SectionTitle from "../atoms/SectionTitle";

const JOBS = [
  { id: "mango", current: true },
  { id: "cloudnonic", current: false },
  { id: "innovatica", current: false },
  { id: "itti", current: false },
  { id: "freelance", current: true },
];

export default function ExperienceSection() {
  const { t } = useTranslation();

  return (
    <section className="gutter bg-white py-[clamp(56px,7vw,88px)] text-ink">
      <SectionTitle>{t("experience.title")}</SectionTitle>
      <ol className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-x-6 gap-y-8">
        {JOBS.map(({ id, current }, i) => (
          <li
            key={id}
            style={{ "--i": i } as CSSProperties}
            className={`reveal border-t-6 pt-4 ${current ? "border-wood" : "border-[#c9d5ee]"}`}>
            <span className="text-muted">{t(`experience.${id}.period`)}</span>
            <strong className="mt-1.5 block text-[21px] leading-[1.2] font-semibold">
              {t(`experience.${id}.company`)}
            </strong>
            <span className="block font-medium">
              {t(`experience.${id}.role`)}
            </span>
            <span className="mt-2 block text-[#35456f]">
              {t(`experience.${id}.summary`)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
