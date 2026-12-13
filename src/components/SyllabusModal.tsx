import { useState } from "react";
import type { Course } from "../data/courses";
import Dialog from "./Dialog";

export default function SyllabusModal({
  c,
  close,
  enrolled,
  enroll,
}: {
  c: Course;
  close: () => void;
  enrolled: boolean;
  enroll: () => void;
}) {
  const [answer, set] = useState(-1);
  return (
    <Dialog title={c.title} close={close}>
      <div className="flow">
        <p>Prerequisites · {c.needs}</p>
        <ol className="list-decimal pl-6">
          {c.modules.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
        <p>Projects · {c.projects.join(", ")}</p>
        <b>{c.question}</b>
        <div className="options">
          {c.options.map((o, i) => (
            <button key={o} aria-pressed={i === answer} onClick={() => set(i)}>
              {o}
            </button>
          ))}
        </div>
        <span role="status">
          {answer < 0 ? "" : answer === c.answer ? "Correct!" : "Try again."}
        </span>
        <button
          className="btn cta"
          onClick={() => (enrolled ? close() : enroll())}
        >
          {enrolled ? "✓ Enrolled · Done" : "Enroll in Track"}
        </button>
      </div>
    </Dialog>
  );
}
