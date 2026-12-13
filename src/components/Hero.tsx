import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CirclePlay, Star } from "lucide-react";
import HeroInteractiveWidget from "./HeroInteractiveWidget";
export default function Hero({
  demo,
  excited,
  ...lesson
}: {
  demo: () => void;
  excited: boolean;
  userXp: number;
  solved: boolean;
  award: () => void;
}) {
  const [isHeroCtaHovered, hover] = useState(false);
  const events = {
    onMouseEnter: () => hover(true),
    onMouseLeave: () => hover(false),
    onFocus: () => hover(true),
    onBlur: () => hover(false),
  };
  return (
    <section className="hero wrap">
      <div>
        <div className="cohort mono">
          <i /> COHORT 04 ENROLLING <b>•</b> 1,420 ACTIVE LEARNERS
        </div>
        <h1>
          {"Master real-world skills by building, not passively watching."
            .split(" ")
            .map((w, i) => (
              <span key={w}>
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.055 }}
                  className="inline-block"
                >
                  {i === 4 ? (
                    <>
                      <em>
                        building
                        <svg viewBox="0 0 210 20" preserveAspectRatio="none">
                          <path
                            fill="#1D4ED8"
                            d="M1 14Q78 -4 209 4L201 11Q96 7 4 20L10 16Z"
                          />
                        </svg>
                      </em>
                      ,
                    </>
                  ) : (
                    w
                  )}
                </motion.span>{" "}
              </span>
            ))}
        </h1>
        <p>
          Learn with interactive micro-lessons, in-browser sandboxes, and
          academic books from Learnly Press.
        </p>
        <div className="actions">
          <a className="btn cta" href="#courses" {...events}>
            Explore Interactive Paths <ArrowRight />
          </a>
          <button className="btn" onClick={demo} {...events}>
            <CirclePlay />
            Try 3-Min Demo Lesson
          </button>
        </div>
        <div className="proof">
          <div className="flex">
            {["AK", "JM", "SL", "RT"].map((x, i) => (
              <b
                key={x}
                style={{
                  background: ["#ffd6ae", "#c6c2ff", "#aee4fa", "#ffedd5"][i],
                }}
              >
                {x}
              </b>
            ))}
          </div>
          <div>
            <strong className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((x) => (
                <Star key={x} size={15} fill="#ffb520" color="#ffb520" />
              ))}{" "}
              <span className="ml-1">4.9/5</span>
            </strong>
            from 3,200+ builders at Linear, Vercel &amp; Stripe
          </div>
        </div>
      </div>
      <HeroInteractiveWidget
        isExcited={isHeroCtaHovered || excited}
        {...lesson}
      />
    </section>
  );
}
