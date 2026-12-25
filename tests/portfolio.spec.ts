import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("homepage answers questions from the real server", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "I put AI agents to work, then I check their work.",
  );
  const answer = page.getByRole("region", { name: "Answer" });
  await expect(page.locator(".ask-status")).toHaveText(/6 records in \d+ ms/);
  await page.getByRole("button", { name: "Do you know COBOL?" }).click();
  await expect(answer).toContainText("Nothing on record");
  await page.getByRole("button", { name: "How does Conqr work?" }).click();
  await expect(answer).toContainText("rules engine");
  await page.getByLabel("Look up a skill").fill("Playwright");
  await page.getByRole("button", { name: "Look up", exact: true }).click();
  await expect(answer).toContainText("Angular v13 to v18");
  await page.route("**/mcp", (route) => route.abort());
  await page.getByRole("button", { name: "What have you automated?" }).click();
  await expect(answer).toContainText("didn’t answer");
  expect(errors).toEqual([]);
});
test("connection details and checks are on the page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".connect pre")).toContainText("/mcp");
  await page.getByRole("tab", { name: "Cursor" }).click();
  await expect(page.locator(".connect pre:visible")).toContainText("mcpServers");
  await page.getByText("Says when it doesn't know").click();
  await expect(page.getByText('"COBOL" returns nothing on record')).toBeVisible();
});
test("the car turns with the arrow keys", async ({ page }) => {
  await page.goto("/");
  const car = page.locator(".car pre");
  await car.scrollIntoViewIfNeeded();
  await expect(car).toContainText("@");
  const before = await car.textContent();
  await car.press("ArrowRight");
  await expect.poll(() => car.textContent()).not.toBe(before);
});
test("old résumé route leads to the current PDF", async ({ page }) => {
  const response = await page.request.get("/resume");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});
test("all case studies have meaningful direct routes", async ({ page }) => {
  for (const slug of [
    "essta",
    "conqr",
    "beyweb",
    "gdravolleyball",
    "qnx",
    "filetriage",
  ]) {
    const response = await page.goto(`/projects/${slug}`);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: "How the pieces fit." }),
    ).toBeVisible();
  }
  expect((await page.goto("/projects/missing"))?.status()).toBe(404);
});
test("Conqr sequences, membership never submits, sample recycle is reversible", async ({
  page,
}) => {
  await page.goto("/projects/conqr");
  for (let i = 0; i < 3; i++)
    await page.getByRole("button", { name: "Next step" }).click();
  await expect(
    page.getByRole("button", { name: "Replay sequence" }),
  ).toBeVisible();
  await expect(page.getByText("Synced", { exact: true })).toHaveCount(3);
  await page.goto("/projects/essta");
  await page.getByRole("tab", { name: "Membership", exact: true }).click();
  await page.getByRole("button", { name: "Preview confirmation" }).click();
  await expect(page.getByRole("status")).toContainText(
    "No application was sent",
  );
  await page.goto("/projects/filetriage");
  await page.getByRole("button", { name: "Recycle", exact: true }).click();
  await expect(page.getByText("coastal-study.webp")).toBeVisible();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(
    page.getByText("morning-light.webp", { exact: true }),
  ).toBeVisible();
});
test("QNX watchdog and emergency stop", async ({ page }) => {
  await page.goto("/projects/qnx");
  await page.getByRole("button", { name: "Send drive" }).click();
  await expect(page.locator(".status-text")).toHaveText("TIMEOUT");
  await page.getByRole("button", { name: "Emergency stop" }).click();
  await expect(page.locator(".status-text")).toHaveText("E-STOP");
  await expect(page.getByRole("button", { name: "Send drive" })).toBeDisabled();
  await page.getByRole("button", { name: "Reset QNX simulation" }).click();
  await expect(page.locator(".status-text")).toHaveText("READY");
});
test("BeyWeb tabs change architecture and 3D is on demand", async ({
  page,
}) => {
  await page.goto("/projects/beyweb");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("tab", { name: "Multiplayer", exact: true }).click();
  await expect(
    page.getByText("Responsive, synchronized play", { exact: true }),
  ).toBeVisible();
  await page.getByRole("tab", { name: "Progression", exact: true }).click();
  await expect(
    page.getByText("A game that keeps growing", { exact: true }),
  ).toBeVisible();
});
test("volleyball sample scores stay on the preview", async ({ page }) => {
  await page.goto("/projects/gdravolleyball");
  await page.getByLabel("Your team").selectOption("Block Party");
  await expect(page.getByText("7:00", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Record sample scores" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Nothing was saved to the league",
  );
  await expect(page.locator("tr", { hasText: "Block Party" })).toContainText(
    "+5",
  );
  await page.getByRole("button", { name: "Clear sample scores" }).click();
  await expect(page.getByRole("status")).toContainText("No games yet");
});
test("mobile has no overflow and navigation works", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.goto("/projects/conqr");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Selected work" })
    .click();
  await expect(page).toHaveURL(/#products$/);
  await expect(page.locator("#products")).toBeInViewport();
  await page.screenshot({ path: "tmp/mobile.png", fullPage: true });
});
test("reduced motion and no JS preserve identity", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("region", { name: "Answer" })).toContainText(
    "guardrails",
  );
  await context.close();
});
test("accessibility on home and case study", async ({ page }) => {
  for (const route of ["/", "/projects/conqr", "/projects/gdravolleyball"]) {
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations,
      JSON.stringify(
        result.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ),
    ).toEqual([]);
  }
});
test("desktop screenshot and assets resolve", async ({ page }) => {
  await page.goto("/");
  await page.screenshot({ path: "tmp/desktop.png", fullPage: true });
  for (const asset of [
    "/media/essta.webp",
    "/media/essta-crop.webm",
    "/media/conqr-tabletop.webm",
    "/media/beyweb-physics.webp",
    "/media/storm-pegasus.glb",
    "/fonts/inter.woff2",
    "/Lakshman-Chelliah-Resume.pdf",
  ])
    expect((await page.request.get(asset)).status(), asset).toBe(200);
});
