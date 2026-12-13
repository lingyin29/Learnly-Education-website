import { chromium, expect } from "@playwright/test";
import { createServer } from "vite";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5191 },
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  await Promise.all(
    [375, 768, 1440].map(async (width) => {
      const page = await browser.newPage({
        viewport: { width, height: 880 },
        reducedMotion: width === 768 ? "reduce" : "no-preference",
      });
      page.setDefaultTimeout(5000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(server.resolvedUrls.local[0]);
      const loc = (s) => page.locator(s),
        click = (name) =>
          page.getByRole("button", { name, exact: true }).click(),
        esc = () => page.keyboard.press("Escape");
      await loc("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
      if (width < 991) {
        await click("Menu");
        await esc();
      }
      await click("2. Check");
      await click("300 ms");
      await click("800 ms");
      await expect(loc(".lessonHead")).toContainText("400 XP");
      await expect(loc(".reader span")).toBeVisible();
      await click("3. Sandbox");
      await click("Jitter off");
      await expect(loc(".lessonBody")).toContainText("640–960");
      await click("Try 3-Min Demo Lesson");
      await click("Solve checkpoint");
      await click("800 ms");
      await click("Review policy");
      await click("Ship policy");
      await click("Finish");
      await click("Ask for Hint");
      await click("Next hint");
      await click("Engineering");
      await page.getByLabel("Difficulty").selectOption("Intermediate");
      await loc("[type=search]").fill("backend");
      await expect(loc(".course")).toHaveCount(1);
      await loc(".course").click();
      await click("Random jitter");
      await click("Enroll in Track");
      await esc();

      await click("Enrolled");
      await expect(loc(".course .enrolled")).toHaveCount(1);
      await click("Probability at Work");
      await page.keyboard.press("ArrowRight");
      await expect(loc(".editorial h3")).toHaveText("The Retrieval Loop");

      await expect(loc(".book[aria-expanded=true]")).toHaveCSS("z-index", "20");
      await loc(".related").click();
      await expect(loc("dialog h3")).toHaveText("Building AI Agents");
      await page.waitForTimeout(900);
      await expect(loc("#courses h2")).toBeInViewport();
      await esc();
      await click("Read Sample Excerpt");
      await expect(loc(".excerpt p")).toHaveCount(2);
      await click("Digital PDF/EPUB · $18");
      await click("Add to Study Bag");
      await expect(loc(".reader span")).toHaveCount(1);
      await click("Increase quantity");
      await expect(loc("dialog")).toContainText("$36");
      await click("Decrease quantity");
      await click("Checkout");
      await click("Confirm demo order");
      await expect(loc("dialog")).toContainText("Demo order confirmed");
      await esc();
      await page
        .getByLabel("Target track")
        .selectOption({ label: "Design Systems in Practice" });
      await click("45m");
      await page.getByLabel("Weekend Review").check();
      await click("Lock In My Study Plan");
      await expect(loc("dialog")).toContainText("45 min/day");
      await expect(loc("dialog select").first()).toHaveValue(
        "Design Systems in Practice",
      );
      await esc();
      await click("Monthly");
      await click("Start Pro Trial");
      await expect(loc("dialog select").last()).toHaveValue("Pro · Monthly");
      await loc("dialog input").fill("demo@example.com");
      await click("Save Pro account");
      await click("Continue learning");
      await page.getByLabel("Newsletter email").fill("test@example.com");
      await click("Subscribe");
      await click("Unsubscribe");

      await expect(loc(".editorial")).toContainText(
        "$0 • Included with Learnly Pro",
      );
      await click("Add to Study Bag");
      await expect(loc("dialog")).toContainText("Subtotal · $0");
      await esc();
      await click("Hardcover + Digital · $46");
      await click("Add to Study Bag");
      await expect(loc("dialog")).toContainText("Subtotal · $46");
      await esc();
      await page.reload();
      await expect(loc(".lessonHead")).toContainText("450 XP");
      await expect(loc(".course .enrolled")).toHaveCount(1);
      await expect(loc(".editorial")).toContainText(
        "$0 • Included with Learnly Pro",
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await loc(".bag").click();
      await expect(loc('dialog [aria-label="Increase quantity"]')).toHaveCount(
        2,
      );
      await expect(loc("dialog")).toContainText("Subtotal · $46");
      expect(errors).toEqual([]);
      console.log("Passed", width);
    }),
  );
} finally {
  await browser.close();
  await server.close();
}
