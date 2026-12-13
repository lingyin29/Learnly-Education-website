import { useState } from "react";
import { motion } from "framer-motion";
import { categories, levels, COURSES, type Course } from "../data/courses";
import { useSaved } from "../state";
import SyllabusModal from "./SyllabusModal";
export function Artwork({ n }: { n: number }) {
  return (
    <svg
      viewBox="-110 -82 220 164"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i} transform={"rotate(" + i * [6, 10, 5, 2, 8, 10, 3][n] + ")"}>
          {n % 2 ? (
            <ellipse rx={72 - i * (n === 3 ? 2 : 0)} ry={18 + (i * n) / 4} />
          ) : (
            <rect
              x={-55 + (i * n) / 4}
              y="-55"
              width="110"
              height={110 - i * 3}
              rx={n * 4}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
export default function CourseCatalog({
  course,
  open,
}: {
  course?: Course;
  open: (course?: Course) => void;
}) {
  const [enrolledCourseIds, save] = useSaved<string[]>(
    "enrolledCourseIds",
    [],
    "enrollments",
    (raw) =>
      COURSES.filter((c) => Array.isArray(raw) && raw.includes(c.title)).map(
        (c) => c.id,
      ),
  );
  const [filter, set] = useState("All Tracks"),
    [level, pick] = useState("All Levels"),
    [q, search] = useState("");
  const list = COURSES.filter(
    (c) =>
      (filter === "All Tracks" ||
        filter === c.category ||
        (filter === "Enrolled" && enrolledCourseIds.includes(c.id))) &&
      (level === "All Levels" || level === c.level) &&
      [c.title, c.teacher, c.category, ...c.projects, ...c.modules]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <section className="wrap section" id="courses">
      <h2>
        Interactive <em>paths</em>
      </h2>
      <div className="filters">
        {["All Tracks", ...categories, "Enrolled"].map((f) => (
          <button
            key={f}
            className="chip"
            aria-pressed={f === filter}
            onClick={() => set(f)}
          >
            {f === filter && <motion.i layoutId="activeCourseFilter" />}
            {f}
          </button>
        ))}
        <select
          className="lg:ml-auto"
          aria-label="Difficulty"
          value={level}
          onChange={(e) => pick(e.target.value)}
        >
          {["All Levels", ...levels].map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <input
          type="search"
          placeholder="Search courses"
          aria-label="Search courses"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((c) => (
          <button
            className="panel course"
            key={c.title}
            onClick={() => open(c)}
          >
            <div style={{ background: c.color }}>
              <Artwork n={COURSES.indexOf(c)} />
              {enrolledCourseIds.includes(c.id) && (
                <span className="enrolled">✓ Enrolled</span>
              )}
              <span className="peek">
                <b>Hands-on projects</b>
                {c.projects.map((p) => (
                  <span key={p}>↗ {p}</span>
                ))}
              </span>
            </div>
            <article>
              <small className="mono">{c.category}</small>
              <h3>{c.title}</h3>
              <div className="mono">
                {c.modules.length} modules · {c.hours}h
              </div>
              <div className="flex items-center mt-5 gap-2 flex-wrap">
                <b className="avatar" style={{ background: c.color }}>
                  {c.teacher[0]}
                </b>
                {c.teacher}
                <span className="ml-auto text-[var(--blue)]">
                  {"▂▄▆".slice(0, c.l + 1)} {c.level}
                </span>
              </div>
            </article>
          </button>
        ))}
      </div>
      {!list.length && (
        <button
          className="btn"
          onClick={() => {
            set("All Tracks");
            pick("All Levels");
            search("");
          }}
        >
          No matches · Clear filters
        </button>
      )}
      {course && (
        <SyllabusModal
          enrolled={enrolledCourseIds.includes(course.id)}
          enroll={() =>
            save((ids) => (ids.includes(course.id) ? ids : [...ids, course.id]))
          }
          c={course}
          close={() => open(undefined)}
        />
      )}
    </section>
  );
}
