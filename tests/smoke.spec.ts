import { expect, test } from "@playwright/test";

// Section ids used by the nav links. Each must render a heading and content
// from Sanity. Update this list when sections are added, removed or renamed.
const sections = ["about", "experience", "projects", "reviews", "contact"];

test("home page renders every section without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);

  // Hero name and page title come from Sanity.
  const name = page.locator("main h1").first();
  await expect(name).not.toBeEmpty();
  await expect(page).toHaveTitle(/\S+ \| \S+/);

  for (const id of sections) {
    const section = page.locator(`section#${id}`);
    await expect(section, `section #${id} is missing`).toHaveCount(1);
    await expect(section.locator("h1").first()).not.toBeEmpty();
    const text = (await section.innerText()).trim();
    expect(text.length, `section #${id} looks empty`).toBeGreaterThan(40);
  }

  // The email comes from Sanity; a missing value would render "mailto:undefined".
  await expect(page.locator("section#contact a[href^='mailto:']")).toHaveAttribute(
    "href",
    /^mailto:[^@\s]+@[^@\s]+$/,
  );

  // Scroll through the page so in-view animations and lazy images run.
  for (const id of sections) {
    await page.locator(`section#${id}`).scrollIntoViewIfNeeded();
  }
  await page.waitForLoadState("networkidle");

  expect(errors, "browser console errors").toEqual([]);
});

test("nav links point at existing sections", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav is hidden on mobile");
  await page.goto("/");

  const hrefs = await page
    .locator("header a[href^='#'], nav a[href^='#']")
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThan(0);

  for (const href of new Set(hrefs)) {
    await expect(page.locator(`${href}`), `${href} has no target`).toHaveCount(1);
  }
});

test("static routes respond", async ({ request }) => {
  const resume = await request.get("/Sherif_Essam_Resume.pdf");
  expect(resume.status()).toBe(200);
  expect(resume.headers()["content-type"]).toContain("application/pdf");

  const llms = await request.get("/llms.txt");
  expect(llms.status()).toBe(200);
  expect(await llms.text()).toContain("Resume");

  const studio = await request.get("/studio");
  expect(studio.status()).toBe(200);
});
