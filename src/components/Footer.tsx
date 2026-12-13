import { Links } from "./Navbar";
import { useSaved } from "../state";
export default function Footer() {
  const [email, set] = useSaved("newsletter", "");
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="flex flex-wrap gap-8 justify-between">
          <div className="grid gap-3">
            <Links />
          </div>
          {email ? (
            <div role="status">
              Subscribed · {email}
              <button className="block underline mt-2" onClick={() => set("")}>
                Unsubscribe
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                set(String(new FormData(e.currentTarget).get("email")));
              }}
            >
              <h3>Learnly newsletter</h3>
              <div className="flex gap-2 my-4">
                <input
                  required
                  type="email"
                  name="email"
                  aria-label="Newsletter email"
                  placeholder="you@example.com"
                />
                <button className="btn cta">Subscribe</button>
              </div>
              <p>Demo subscription saved on this device.</p>
            </form>
          )}
        </div>
        <strong>LEARNLY</strong>
      </div>
    </footer>
  );
}
