import { ShoppingBag, Menu, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Signup, Profile } from "../state";
import Dialog from "./Dialog";
export function Links({ close }: { close?: () => void }) {
  return (
    <>
      {["Methodology", "Courses", "Bookstore", "Planner", "Pricing"].map(
        (t) => (
          <a key={t} onClick={close} href={"#" + t.toLowerCase()}>
            {t}
          </a>
        ),
      )}
    </>
  );
}
export default function Navbar({
  count,
  profile,
  auth,
  open,
}: {
  count: number;
  profile: Profile | null;
  auth: (data?: Signup) => void;
  open: () => void;
}) {
  const [menu, set] = useState(false);
  const sign = (
    <button
      onClick={() => auth({ signin: true })}
      className={profile ? "user" : ""}
    >
      {profile ? profile.email.slice(0, 2).toUpperCase() : "Sign in"}
    </button>
  );
  return (
    <header className="sticky top-4 max-w-5xl mx-auto mt-4 rounded-full backdrop-blur-md bg-white/85 border border-[#E6E3DC]">
      <a className="brand" href="#root">
        <svg width="35" height="34" viewBox="0 0 36 32" fill="currentColor">
          <path d="M1 5l15 6v20L1 25zm34 0l-15 6v20l15-6z" />
          <path
            fill="#EA580C"
            stroke="#0F172A"
            strokeWidth="1.6"
            d="M5 1l13 5 13-5v5l-13 5L5 6z"
          />
        </svg>
        Learnly
      </a>
      <nav>
        <Links />
      </nav>
      <button
        className="bag"
        aria-label={"Study Bag, " + count + " items"}
        onClick={open}
      >
        <ShoppingBag size={21} />
        <b>{count}</b>
      </button>
      <div className="sign">{sign}</div>
      <button
        className="btn cta"
        onPointerMove={(e) => {
          if (
            e.pointerType !== "mouse" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const el = e.currentTarget,
            r = el.getBoundingClientRect();
          el.style.translate =
            (e.clientX - r.left - r.width / 2) * 0.09 + "px -3px";
        }}
        onPointerLeave={(e) => (e.currentTarget.style.translate = "")}
        onClick={() => auth()}
      >
        Start Learning
        <ArrowUpRight />
      </button>
      <button className="menu" aria-label="Menu" onClick={() => set(true)}>
        <Menu />
      </button>
      {menu && (
        <Dialog title="Learnly" drawer close={() => set(false)}>
          <div className="grid gap-6 mt-8 justify-items-start">
            <Links close={() => set(false)} />
            <div onClick={() => set(false)}>{sign}</div>
          </div>
        </Dialog>
      )}
    </header>
  );
}
