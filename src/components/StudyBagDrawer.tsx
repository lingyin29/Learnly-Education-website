import { useState } from "react";
import { books } from "../data/books";
import { itemKey, type Item } from "../state";
import Dialog from "./Dialog";
export default function StudyBagDrawer({
  bag,
  isProMember,
  update,
  close,
}: {
  bag: Item[];
  isProMember: boolean;
  update: (b: Item[]) => void;
  close: () => void;
}) {
  const [step, set] = useState(0);
  function quantity(item: Item, n: number) {
    update(
      bag.map((b) => (b === item ? { ...b, n } : b)).filter((b) => b.n > 0),
    );
  }
  function cost(b: Item) {
    return (
      b.n *
      (b.print
        ? books[b.id].pricePrint
        : isProMember
          ? 0
          : books[b.id].priceDigital)
    );
  }
  return (
    <Dialog title="Study Bag" drawer close={close}>
      <div className="flow">
        {bag.length ? (
          <>
            {bag.map((b) => (
              <div key={itemKey(b)} className="border-b border-white/20 pb-4">
                <b>{books[b.id].title}</b>
                <p>
                  {b.print ? "Hardcover + Digital" : "Digital PDF/EPUB"} × {b.n}{" "}
                  · ${cost(b)}
                </p>
                {!step && (
                  <div className="options">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => quantity(b, b.n - 1)}
                    >
                      −
                    </button>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => quantity(b, b.n + 1)}
                    >
                      +
                    </button>
                    <button onClick={() => quantity(b, 0)}>Remove</button>
                  </div>
                )}
              </div>
            ))}
            <b>Subtotal · ${bag.reduce((s, b) => s + cost(b), 0)}</b>
            {step === 1 && (
              <p>Simulated checkout. No charges or deliveries will be made.</p>
            )}
            <button
              className="btn cta"
              onClick={() => {
                set(step + 1);
                if (step) update([]);
              }}
            >
              {step ? "Confirm demo order" : "Checkout"}
            </button>
            {step === 1 && <button onClick={() => set(0)}>Edit bag</button>}
          </>
        ) : (
          <>
            <p>
              {step === 2
                ? "Demo order confirmed. Your study bag has been cleared."
                : "Your bag is empty."}
            </p>
            <a className="btn cta" href="#bookstore" onClick={close}>
              Browse Learnly Press
            </a>
          </>
        )}
      </div>
    </Dialog>
  );
}
