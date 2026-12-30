import { useTranslation } from "react-i18next";

import SectionTitle from "../atoms/SectionTitle";

const EMAIL = "contact@melkoh.dev";
const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/Melkoh02" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/milko-gutierrez/" },
  { label: "Instagram", href: "https://www.instagram.com/melkoh.dev" },
];

export default function ContactSection() {
  const { t } = useTranslation();

  return (
    <footer
      id="contact"
      className="gutter flex flex-wrap items-end justify-between gap-x-12 gap-y-6 bg-wall-dark pt-14 pb-8 sm:pt-20">
      <div>
        <SectionTitle>{t("contact.title")}</SectionTitle>
        <a
          href={`mailto:${EMAIL}`}
          className="press mt-6 inline-flex min-h-[54px] items-center rounded-[14px] bg-gold px-[26px] text-xl font-semibold text-ink hover:bg-white">
          {EMAIL}
        </a>
      </div>
      <div className="flex flex-wrap gap-x-7">
        {SOCIAL_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 underline underline-offset-4 transition-[text-underline-offset] duration-300 ease-spring hover:underline-offset-8">
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
