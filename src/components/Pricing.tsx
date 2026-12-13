import { useState } from "react";
import { motion } from "framer-motion";
import type { Signup } from "../state";
export default function Pricing({
  auth,
  isProMember,
  startTrial,
}: {
  auth: (s: Signup) => void;
  isProMember: boolean;
  startTrial: (plan: string) => void;
}) {
  const [annual, set] = useState(true);
  return (
    <section id="pricing" className="wrap section text-center">
      <h2>
        Choose your <em>plan</em>
      </h2>
      <div className="seg max-w-sm mx-auto">
        <button aria-pressed={!annual} onClick={() => set(false)}>
          Monthly
        </button>
        <button aria-pressed={annual} onClick={() => set(true)}>
          Annual (Save 25%)
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto text-left mt-7">
        {["Free Starter", "Learnly Pro"].map((p, i) => (
          <article className={"panel flow " + (i ? "dark" : "")} key={p}>
            <h3>{p}</h3>
            <div>
              <motion.strong
                className="inline-block text-5xl"
                key={String(annual)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                ${i ? (annual ? 24 : 32) : 0}
              </motion.strong>{" "}
              /mo {i && annual ? "· $288 billed annually" : ""}
            </div>
            <p>
              {i
                ? "All interactive tracks and the full Learnly Press digital library."
                : "Try sample lessons, sandbox exercises and book excerpts."}
            </p>
            <button
              className={"btn mt-auto " + (i ? "cta" : "")}
              onClick={() => {
                if (i && !isProMember)
                  startTrial(annual ? "Pro · Annual" : "Pro · Monthly");
                auth({
                  plan: i ? (annual ? "Pro · Annual" : "Pro · Monthly") : p,
                });
              }}
            >
              {i
                ? isProMember
                  ? "Manage Pro trial"
                  : "Start Pro Trial"
                : "Start for free"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
