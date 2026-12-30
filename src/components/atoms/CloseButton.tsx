import { CloseIcon } from "./icons";

interface CloseButtonProps {
  label: string;
  onClick: () => void;
}

export default function CloseButton({ label, onClick }: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="press grid size-12 flex-none cursor-pointer place-items-center rounded-[14px] bg-chip hover:bg-line">
      <CloseIcon />
    </button>
  );
}
