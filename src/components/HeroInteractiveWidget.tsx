import { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { Zap, Flame, Layers, ArrowRight, RotateCcw } from "lucide-react";
import BookReaderCharacter from "./BookReaderCharacter";
export default function HeroInteractiveWidget({
  isExcited,
  userXp,
  solved,
  award,
}: {
  isExcited: boolean;
  userXp: number;
  solved: boolean;
  award: () => void;
}) {
  const x = useMotionValue(0),
    y = useMotionValue(0),
    rotateX = useSpring(y),
    rotateY = useSpring(x),
    reduce = useReducedMotion();
  const [step, set] = useState(0),
    [pick, choose] = useState(-1),
    [jitter, toggle] = useState(false),
    [attempt, change] = useState(3);
  const won = solved;
  return (
    <div className="widget">
      <div className="sheet" />
      <div className="sheet second" />
      <motion.div
        className="lesson panel"
        style={{ rotateX, rotateY }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - r.left - r.width / 2) / 100);
          y.set((r.top + r.height / 2 - e.clientY) / 100);
        }}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
      >
        <div className="lessonHead">
          <span className="tile">
            <Layers size={21} />
          </span>
          Live Lesson Preview
          <div className="mono ml-auto">
            <Zap fill="#ffbc20" color="#efa600" size={17} />
            {userXp} XP <Flame fill="#ff7635" color="#ff7635" size={17} />
            {won ? 13 : 12}d
          </div>
        </div>
        <div className="seg">
          {["Concept", "Check", "Sandbox"].map((t, i) => (
            <button
              key={t}
              aria-pressed={i === step}
              onClick={() => {
                choose(-1);
                set(i);
              }}
            >
              {i + 1}. {t}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="lessonBody"
          >
            <small className="mono">BACKEND ENGINEERING · LESSON 03</small>
            {step === 0 ? (
              <>
                <h3>Exponential backoff</h3>
                <p>
                  When a request fails, double the delay between retries to give
                  the server time to recover.
                </p>
                <pre>
                  <span className="lights">
                    <i />
                    <i />
                    <i /> <span className="ml-auto">retry.ts</span>
                  </span>
                  <code>
                    <b>const</b> <u>getDelay</u> = (attempt: <b>number</b>)
                    =&gt; {"{"}
                    <br /> <b>return</b> <i>100</i> * <i>2</i> ** attempt
                    <br />
                    {"}"}
                  </code>
                </pre>
              </>
            ) : step === 1 ? (
              <>
                <h3>Check your intuition</h3>
                <p>With a 100 ms base delay, what does getDelay(3) return?</p>
                <div className="options">
                  {[300, 800, 600].map((v, i) => (
                    <button
                      disabled={won}
                      key={v}
                      aria-pressed={(won ? 1 : pick) === i}
                      onClick={() => {
                        choose(i);
                        if (i === 1) award();
                      }}
                    >
                      {v} ms
                    </button>
                  ))}
                </div>
                <p role="status">
                  {won
                    ? "Correct! 100 × 2³ = 800 ms."
                    : pick >= 0
                      ? "Try again. Double the base three times."
                      : ""}
                </p>
                {pick === 1 && (
                  <motion.b
                    className="reward"
                    animate={{ y: [0, -50, -65], opacity: [1, 1, 0] }}
                    transition={{ duration: 2 }}
                  >
                    +50 XP!
                  </motion.b>
                )}
              </>
            ) : (
              <>
                <h3>Retry sandbox</h3>
                <label>
                  Attempt {attempt}
                  <input
                    className="block w-full my-4"
                    type="range"
                    min="0"
                    max="6"
                    value={attempt}
                    onChange={(e) => change(+e.target.value)}
                  />
                </label>
                <button
                  className="chip"
                  aria-pressed={jitter}
                  onClick={() => toggle(!jitter)}
                >
                  Jitter {jitter ? "±20%" : "off"}
                </button>
                <p className="mono mt-4">
                  Delay ·{" "}
                  {jitter
                    ? 80 * 2 ** attempt + "–" + 120 * 2 ** attempt
                    : 100 * 2 ** attempt}{" "}
                  ms
                </p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="lessonFoot relative">
          <div
            aria-label="Lesson progress"
            role="progressbar"
            aria-valuenow={step + 1}
            aria-valuemin={0}
            aria-valuemax={3}
            className="absolute left-0 top-0 h-0.5 bg-[var(--blue)] transition-all"
            style={{ width: ((step + 1) * 100) / 3 + "%" }}
          />
          <button
            onClick={() => {
              choose(-1);
              set((step + 1) % 3);
            }}
          >
            {["Next: Check", "Try sandbox", "Start over"][step]}
            {step === 2 ? <RotateCcw size={16} /> : <ArrowRight size={16} />}
          </button>
        </div>
      </motion.div>
      <BookReaderCharacter isExcited={isExcited} />
    </div>
  );
}
