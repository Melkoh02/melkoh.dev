import { useTranslation } from "react-i18next";

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <header className="gutter flex flex-wrap items-end justify-between gap-x-12 gap-y-3 sm:gap-y-[18px] pt-[clamp(16px,4vw,56px)]">
      <h1 className="rise max-w-[720px] flex-[1_1_min(520px,100%)] text-[clamp(38px,5.4vw,70px)] leading-[1.02] font-semibold tracking-[-0.025em]">
        {t("hero.title")}
      </h1>
      <p className="rise [--i:1] flex-[0_1_340px] text-lg text-[#e6edfb]">
        {t("hero.description")}
      </p>
    </header>
  );
}
