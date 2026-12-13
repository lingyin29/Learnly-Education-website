import { useState } from "react";
import { COURSES } from "../data/courses";
import type { Profile, Signup } from "../state";
import Dialog from "./Dialog";
const plans = ["Free Starter", "Pro · Annual", "Pro · Monthly"];
export default function AuthModal({
  context,
  profile,
  login,
  close,
}: {
  context: Signup;
  profile: Profile | null;
  login: (v: Profile | null) => void;
  close: () => void;
}) {
  const [signin, set] = useState(context.signin),
    [done, finish] = useState(!!profile && !!context.signin);
  const [email, write] = useState(profile?.email ?? ""),
    [plan, pick] = useState(context.plan ?? profile?.plan ?? plans[0]),
    [track, choose] = useState(
      context.track ?? profile?.track ?? COURSES[0].title,
    );
  const schedule =
    track === context.track
      ? context.schedule
      : track === profile?.track
        ? profile.schedule
        : undefined;
  return (
    <Dialog
      title={
        done
          ? "Your Learnly account"
          : signin
            ? "Sign in"
            : profile
              ? "Update study plan"
              : context.plan?.startsWith("Pro")
                ? "Learnly Pro"
                : "Create Free Account"
      }
      close={close}
    >
      {done && profile ? (
        <div className="flow">
          <p>Signed in as {profile.email}</p>
          <b>{profile.track}</b>
          <p>
            {profile.plan} · {profile.schedule ?? "Self-paced"}
          </p>
          <button className="btn cta" onClick={close}>
            Continue learning
          </button>
          <button
            onClick={() => {
              login(null);
              close();
            }}
          >
            Sign out
          </button>
        </div>
      ) : (
        <form
          className="flow"
          onSubmit={(e) => {
            e.preventDefault();
            login({ email, plan, track, schedule });
            finish(true);
          }}
        >
          <p>Local demo account. No password or payment required.</p>
          <label>
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(e) => write(e.target.value)}
            />
          </label>
          <label>
            Track
            <select value={track} onChange={(e) => choose(e.target.value)}>
              {COURSES.map((c) => (
                <option key={c.title}>{c.title}</option>
              ))}
            </select>
          </label>
          <label>
            Plan
            <select value={plan} onChange={(e) => pick(e.target.value)}>
              {plans.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          {schedule && <p>{schedule}</p>}
          <button className="btn cta">
            {signin
              ? "Sign in"
              : profile
                ? "Save plan"
                : plan === plans[0]
                  ? "Create Free Account"
                  : "Save Pro account"}
          </button>
          {!profile && (
            <button type="button" onClick={() => set(!signin)}>
              {signin ? "Create Free Account" : "Sign in"}
            </button>
          )}
        </form>
      )}
    </Dialog>
  );
}
