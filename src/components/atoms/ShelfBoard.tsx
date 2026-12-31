/** The piece of shelf under one object. */
export default function ShelfBoard() {
  return (
    <>
      <span className="block h-3 w-full bg-wood sm:h-4" />
      <span className="block h-[7px] w-full bg-wood-dark sm:h-[9px]" />
      <span className="block h-2 w-full bg-wall-dark sm:h-3" />
    </>
  );
}
