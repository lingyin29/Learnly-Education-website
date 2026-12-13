import { useState } from "react";
import Dialog from "./Dialog";
export default function DemoLessonModal({
  close,
  award,
  completed,
}: {
  close: () => void;
  award: () => void;
  completed: boolean;
}) {
  const [replay] = useState(completed);
  const [step, set] = useState(0),
    [choice, pick] = useState(0);
  return (
    <Dialog
      title={["01 / Read", "02 / Solve", "03 / Ship", "Lesson complete"][step]}
      close={close}
    >
      <div className="flow">
        {step === 0 ? (
          <>
            <b>Build a retry policy</b>
            <p>
              A busy service needs time to recover. Start at 200 ms, then double
              the delay after each failure.
            </p>
          </>
        ) : step === 1 ? (
          <>
            <p>Complete the sequence. 200 ms → 400 ms → ?</p>
            {[600, 800, 1000].map((n) => (
              <button
                className="chip"
                aria-pressed={n === choice}
                key={n}
                onClick={() => pick(n)}
              >
                {n} ms
              </button>
            ))}
            <p role="status">
              {choice === 800
                ? "Correct!"
                : choice
                  ? "Try multiplying 400 by 2."
                  : ""}
            </p>
          </>
        ) : step === 2 ? (
          <>
            <p>Your retry schedule is ready to ship.</p>
            <code>[200, 400, 800] ms · 1.4 s total</code>
          </>
        ) : (
          <h3 className="accent">
            {replay
              ? "✦ Retry badge already earned"
              : "✦ +50 XP · Retry badge earned"}
          </h3>
        )}
        <button
          className="btn cta"
          disabled={step === 1 && choice !== 800}
          onClick={() => {
            if (step === 2) award();
            step === 3 ? close() : set(step + 1);
          }}
        >
          {["Solve checkpoint", "Review policy", "Ship policy", "Finish"][step]}
        </button>
      </div>
    </Dialog>
  );
}
