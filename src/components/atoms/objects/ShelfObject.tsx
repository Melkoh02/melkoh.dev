import type { ReactNode } from "react";

interface ShelfObjectProps {
  children: ReactNode;
}

/**
 * Frame for an object standing on a shelf. Parts may move above and beside the
 * frame, but never below it, where the shelf is.
 */
export default function ShelfObject({ children }: ShelfObjectProps) {
  return (
    <svg
      viewBox="0 0 200 220"
      aria-hidden="true"
      className="shelf-object mx-auto block w-full max-w-[190px]">
      {children}
    </svg>
  );
}
