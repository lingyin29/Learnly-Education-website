import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BentoGrid from "./components/BentoGrid";
import CourseCatalog from "./components/CourseCatalog";
import AcademicBookstoreShelf from "./components/AcademicBookstoreShelf";
import LearningCalculator from "./components/LearningCalculator";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import StudyBagDrawer from "./components/StudyBagDrawer";
import AuthModal from "./components/AuthModal";
import DemoLessonModal from "./components/DemoLessonModal";
import { COURSES, type Course } from "./data/courses";
import {
  itemKey,
  useSaved,
  type Profile,
  type Item,
  type Signup,
} from "./state";
function App() {
  const [panel, show] = useState(""),
    [context, set] = useState<Signup>({});
  const [profile, setProfile] = useSaved<Profile | null>("account", null),
    [bag, update] = useSaved<Item[]>("studyBag", [], "bag"),
    [isProMember, setPro] = useSaved(
      "isProMember",
      !!profile?.plan?.startsWith("Pro"),
    ),
    [userXp, setXp] = useSaved("userXp", 350),
    [completed, setCompleted] = useSaved<string[]>("completedLessons", []),
    [course, openCourse] = useState<Course>(),
    [celebration, celebrate] = useState(0);
  useEffect(() => {
    if (!celebration) return;
    const timer = setTimeout(() => celebrate(0), 1900);
    return () => clearTimeout(timer);
  }, [celebration]);
  function reward(lesson: string) {
    if (completed.includes(lesson)) return;
    setCompleted((items) => [...items, lesson]);
    setXp((xp) => xp + 50);
    celebrate((n) => n + 1);
  }
  function login(next: Profile | null) {
    setProfile(next);
    setPro(!!next?.plan?.startsWith("Pro"));
  }
  function related(title: string) {
    const match = COURSES.find((c) => c.title === title);
    if (!match) return;
    document
      .getElementById("courses")
      ?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    openCourse(match);
  }

  function auth(data: Signup = {}) {
    set({
      plan: isProMember
        ? profile?.plan?.startsWith("Pro")
          ? profile.plan
          : "Pro · Annual"
        : undefined,
      ...data,
    });
    show("auth");
  }
  function close() {
    show("");
  }
  function add(id: number, print: boolean) {
    const key = itemKey({ id, print });
    const exists = bag.find((b) => itemKey(b) === key);
    celebrate((n) => n + 1);
    update(
      exists
        ? bag.map((b) => (b === exists ? { ...b, n: b.n + 1 } : b))
        : [...bag, { id, print, n: 1 }],
    );
    show("bag");
  }
  return (
    <MotionConfig reducedMotion="user">
      <Navbar
        count={bag.reduce((a, b) => a + b.n, 0)}
        profile={profile}
        auth={auth}
        open={() => show("bag")}
      />
      <main>
        <Hero
          userXp={userXp}
          excited={!!celebration}
          solved={completed.includes("backoff")}
          award={() => reward("backoff")}
          demo={() => show("demo")}
        />
        <BentoGrid />
        <CourseCatalog course={course} open={openCourse} />
        <AcademicBookstoreShelf
          add={add}
          isProMember={isProMember}
          related={related}
        />
        <LearningCalculator auth={auth} />
        <Pricing
          auth={auth}
          isProMember={isProMember}
          startTrial={(plan) => {
            setPro(true);
            if (profile) setProfile({ ...profile, plan });
          }}
        />
      </main>
      <Footer />
      {panel === "auth" && (
        <AuthModal {...{ context, profile, login, close }} />
      )}
      {panel === "bag" && (
        <StudyBagDrawer {...{ bag, update, close, isProMember }} />
      )}
      {panel === "demo" && (
        <DemoLessonModal
          award={() => reward("demo")}
          completed={completed.includes("demo")}
          close={close}
        />
      )}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
