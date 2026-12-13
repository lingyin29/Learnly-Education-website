import { useState, useEffect } from "react";
export type Signup = {
  plan?: string;
  track?: string;
  schedule?: string;
  signin?: boolean;
};
export type Profile = Signup & { email: string };
export type Item = { id: number; print: boolean; n: number };
export function itemKey(item: Pick<Item, "id" | "print">) {
  const format = item.print ? "print" : "digital";
  return item.id + "-" + format;
}
export function useSaved<T>(
  key: string,
  initial: T,
  legacyKey?: string,
  migrate?: (raw: unknown) => T,
) {
  const [value, set] = useState<T>(() => {
    try {
      const stored = localStorage.getItem("learnly-" + key);
      if (stored !== null) return JSON.parse(stored) ?? initial;
      const legacy = legacyKey && localStorage.getItem("learnly-" + legacyKey);
      if (!legacy) return initial;
      const parsed = JSON.parse(legacy);
      return migrate ? migrate(parsed) : (parsed ?? initial);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("learnly-" + key, JSON.stringify(value));
    } catch {}
  }, [value, key]);
  return [value, set] as const;
}
