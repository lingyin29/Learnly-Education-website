import { motion } from "framer-motion";
import { useState } from "react";
import {
  Terminal,
  Brain,
  Flame,
  Timer,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
const stages = [
  "00:00 Hook",
  "04:00 Guided Build",
  "11:00 Challenge",
  "15:00 Ship",
];
export default function BentoGrid() {
  const [color, set] = useState("#1D4ED8"),
    [day, select] = useState(3),
    [stage, move] = useState(1),
    [show, preview] = useState(false),
    [hint, next] = useState(0);
  const count = [2, 4, 1, 5, 3, 2, 1][day];
  return (
    <section id="methodology" className="wrap section">
      <h2>
        Why Learnly <em>sticks</em>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5 bento">
        <article className="panel md:col-span-4">
          <h3>
            <Terminal />
            Interactive browser sandboxes
          </h3>
          <div className="playground">
            <div>
              <code>background: {color}</code>
              <div className="flex gap-3 mt-5">
                {["#1D4ED8", "#a9ceff", "#ffbb90"].map((c) => (
                  <button
                    key={c}
                    aria-label={"Use " + c}
                    aria-pressed={color === c}
                    onClick={() => set(c)}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>
            <strong
              style={{
                background: color,
                color: color === "#1D4ED8" ? "white" : "var(--ink)",
              }}
            >
              Learnly
            </strong>
          </div>
        </article>
        <article className="panel md:col-span-2">
          <h3>
            <Brain />
            Spaced repetition
          </h3>
          <svg viewBox="0 0 250 105" className="w-full max-h-32">
            {[
              "M1 5 Q20 50 40 55 L43 5Q67 40 91 42L94 5Q140 32 160 30L164 5Q205 15 247 16",
              "M1 5 Q30 90 247 98",
            ].map((d, i) => (
              <motion.path
                key={d}
                d={d}
                stroke={i ? "#aaa" : "#1D4ED8"}
                strokeWidth="4"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.5 }}
              />
            ))}
          </svg>
          <div className="flex justify-between flex-wrap mono">
            <b className="text-[var(--blue)]">92% Learnly</b>18% Video-only
          </div>
        </article>
        <article className="panel md:col-span-2">
          <h3>
            <Flame />
            Streak & skill tree
          </h3>
          <div className="week">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
              <button
                key={d}
                aria-label={d}
                aria-pressed={i === day}
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                onClick={() => select(i)}
              >
                {d[0]}
              </button>
            ))}
          </div>
          <p>
            {count * 50} XP · {count} {count === 1 ? "lesson" : "lessons"}{" "}
            completed
          </p>
        </article>
        <article className="panel md:col-span-4">
          <h3>
            <Timer />
            15-minute daily sprints
          </h3>
          <div className="options">
            {stages.map((s, i) => (
              <button
                key={s}
                aria-pressed={stage === i}
                onClick={() => move(i)}
              >
                {s}
              </button>
            ))}
          </div>
          <p>
            {
              [
                "See why synchronized retries overload a service.",
                "Build a retry function with a mentor, line by line.",
                "Add a randomized delay and run a load test.",
                "Publish your working retry policy to your portfolio.",
              ][stage]
            }
          </p>
        </article>
        <article className="panel md:col-span-3">
          <h3>
            <ShieldCheck />
            Verified portfolio
          </h3>
          <button className="credential" onClick={() => preview(!show)}>
            {show ? "← Back to credential" : "Retry engine · View artifact ↗"}
          </button>
          {show && (
            <div className="mt-4">
              <code>delay(n) = 100 × 2ⁿ</code>
              {[100, 200, 400].map((v) => (
                <div
                  key={v}
                  className="my-1 bg-orange-200"
                  style={{ width: v / 4 + "%" }}
                >
                  {v}ms
                </div>
              ))}
            </div>
          )}
        </article>
        <article className="panel md:col-span-3">
          <h3>
            <Sparkles />
            Socratic AI + mentor hints
          </h3>
          <p>How could you prevent a retry storm?</p>
          {hint > 0 && (
            <p>What happens if every client waits exactly one second?</p>
          )}
          {hint > 1 && (
            <p>Which part of the delay could vary between clients?</p>
          )}
          <button className="chip mt-4" onClick={() => next((hint + 1) % 3)}>
            {["Ask for Hint", "Next hint", "Reset hints"][hint]}
          </button>
        </article>
      </div>
    </section>
  );
}
