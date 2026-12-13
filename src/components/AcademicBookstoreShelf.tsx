import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { books, genres } from "../data/books";
import { Artwork } from "./CourseCatalog";
import { ShoppingBag } from "lucide-react";
export default function AcademicBookstoreShelf({
  add,
  isProMember,
  related,
}: {
  isProMember: boolean;
  related: (title: string) => void;
  add: (id: number, print: boolean) => void;
}) {
  const [genre, set] = useState("All Editions"),
    [id, open] = useState(1),
    [print, format] = useState(true),
    [sample, read] = useState(false);
  const list = books.filter(
      (b) => genre === "All Editions" || b.category === genre,
    ),
    book = books[id];
  const shelf = useRef<HTMLDivElement>(null),
    reduce = useReducedMotion();
  function choose(n: number) {
    open(n);
    read(false);
  }
  useEffect(() => {
    const timer = setTimeout(() => {
      const el = shelf.current,
        node = el?.querySelector<HTMLElement>("[aria-expanded=true]");
      if (el && node)
        el.scrollTo({
          left: node.offsetLeft - (el.clientWidth - node.offsetWidth) / 2,
          behavior: reduce ? "instant" : "smooth",
        });
    }, 400);
    return () => clearTimeout(timer);
  }, [id, genre, reduce]);
  return (
    <section id="bookstore" className="wrap section">
      <h2>
        Learnly <em>Press</em>
      </h2>
      <div className="filters">
        {["All Editions", ...genres].map((g) => (
          <button
            key={g}
            className="chip"
            aria-pressed={g === genre}
            onClick={() => {
              set(g);
              choose(
                books.find((b) => g === "All Editions" || b.category === g)!.id,
              );
            }}
          >
            {g}
          </button>
        ))}
      </div>
      <div
        ref={shelf}
        className="shelf"
        onKeyDown={(e) => {
          if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            const i = list.findIndex(
              (b) => b.id === Number((e.target as HTMLElement).dataset.id),
            );
            const n =
              (i + (e.key === "ArrowRight" ? 1 : -1) + list.length) %
              list.length;
            choose(list[n].id);
            shelf.current
              ?.querySelectorAll("button")
              [n].focus({ preventScroll: true });
          }
        }}
      >
        {list.map((b) => {
          const active = b === book;
          return (
            <motion.button
              key={b.id}
              data-id={b.id}
              aria-expanded={active}
              aria-label={b.title}
              className={active ? "book z-20" : "book z-10"}
              initial={false}
              animate={{ width: active ? 245 : b.spineWidth }}
              whileHover={active || reduce ? {} : { y: -14, rotateZ: -1.5 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              style={{ height: b.bookHeight, color: b.textColor }}
              onClick={() => choose(active ? -1 : b.id)}
            >
              <motion.span
                className="spine"
                initial={false}
                animate={{ rotateY: active ? -90 : 0 }}
                style={{ backgroundColor: b.spineBg, width: b.spineWidth }}
              >
                <b>LP</b>
                <span>
                  {b.title}
                  <small>{b.author}</small>
                </span>
                <small>{b.number}</small>
              </motion.span>
              <motion.span
                className="cover"
                initial={false}
                animate={{ rotateY: active ? 0 : 90 }}
                transition={{ type: "spring", stiffness: 155, damping: 23 }}
                style={{ backgroundColor: b.coverBg }}
              >
                <small className="mono">LP / {b.number}</small>
                <strong>{b.title}</strong>
                <small>{b.subtitle}</small>
                <span style={{ color: b.accentColor }}>
                  <Artwork n={b.id} />
                </span>
                <b>{b.author}</b>
              </motion.span>
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        {book && (
          <motion.article
            key={id}
            className="panel editorial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div>
              <small className="mono">
                ISBN {book.isbn} · {book.pages} pp · {book.edition}
              </small>
              <h3>{book.title}</h3>
              <p>
                {book.author} · {book.subtitle}
              </p>
              <div className="options">
                <button aria-pressed={!sample} onClick={() => read(false)}>
                  Overview & Chapters
                </button>
                <button aria-pressed={sample} onClick={() => read(true)}>
                  Read Sample Excerpt
                </button>
              </div>
              {sample ? (
                <div className="excerpt">
                  {book.excerpt.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              ) : (
                <>
                  <p>{book.abstract}</p>
                  <ol className="list-decimal pl-5 mt-4">
                    {book.chapters.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ol>
                </>
              )}
            </div>
            <div className="flow">
              <b>Choose format</b>
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  className="chip"
                  aria-pressed={v === print}
                  onClick={() => format(v)}
                >
                  {v ? "Hardcover + Digital" : "Digital PDF/EPUB"} · $
                  {v
                    ? book.pricePrint
                    : isProMember
                      ? "0 • Included with Learnly Pro"
                      : book.priceDigital}
                </button>
              ))}
              <button className="btn cta" onClick={() => add(id, print)}>
                <ShoppingBag />
                Add to Study Bag
              </button>
              <button
                className="related"
                onClick={() => related(book.relatedCourse)}
              >
                Related track · {book.relatedCourse} ↗
              </button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
