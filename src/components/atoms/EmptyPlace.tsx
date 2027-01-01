import ShelfObject from "./objects/ShelfObject";
import ShelfBoard from "./ShelfBoard";

/** A place without an object, so that a shelf reaches the edge of the page. */
export default function EmptyPlace({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <div className="px-2.5 sm:pt-5">
        <ShelfObject>{null}</ShelfObject>
      </div>
      <ShelfBoard />
    </div>
  );
}
