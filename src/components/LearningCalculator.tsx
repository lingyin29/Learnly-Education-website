import { useState } from "react";
import { motion } from "framer-motion";
import { COURSES } from "../data/courses";
import type { Signup } from "../state";
export default function LearningCalculator({
  auth,
}: {
  auth: (s: Signup) => void;
}) {
  const [m, time] = useState(30),
    [weekend, toggle] = useState(false),
    [idx, set] = useState(0);
  const c = COURSES[idx],
    date = new Date();
  let minutes = c.hours * 60;
  while (minutes > 0) {
    if (weekend || date.getDay() % 6 !== 0) minutes -= m;
    if (minutes > 0) date.setDate(date.getDate() + 1);
  }
  // Spread the course's 50 XP per quarter-hour over all study weeks, including a partial final week.
  const totalMinutes = c.hours * 60;
  const weeks = Math.ceil(totalMinutes / (m * (weekend ? 7 : 5)));
  const weeklyXp = Math.ceil(((totalMinutes / 15) * 50) / weeks);
  const schedule =
    m + " min/day · " + (weekend ? "With weekend review" : "Weekdays only");
  return (
    <section id="planner" className="wrap section">
      <div className="dark planner">
        <div>
          <h2>
            Plan your <em>week</em>
          </h2>
          <b>Daily study time</b>
          <div className="options">
            {[15, 30, 45, 60].map((t) => (
              <button key={t} aria-pressed={t === m} onClick={() => time(t)}>
                {t}m
              </button>
            ))}
          </div>
          <label>
            Target track
            <select value={idx} onChange={(e) => set(+e.target.value)}>
              {COURSES.map((c, i) => (
                <option value={i} key={i}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <label className="flex gap-3 mt-5">
            <input
              type="checkbox"
              checked={weekend}
              onChange={() => toggle(!weekend)}
            />
            Weekend Review
          </label>
        </div>
        <div className="flow">
          {[
            date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
            c.projects.length,
            c.hours + " h",
            weeklyXp + " XP",
          ].map((v, i) => (
            <div className="stat" key={i}>
              {
                [
                  "Projected finish",
                  "Projects shipped",
                  "Hands-on time",
                  "Weekly goal",
                ][i]
              }
              <motion.b
                key={v}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {v}
              </motion.b>
            </div>
          ))}
          <button
            className="btn cta"
            onClick={() => auth({ schedule, track: c.title })}
          >
            Lock In My Study Plan
          </button>
        </div>
      </div>
    </section>
  );
}
