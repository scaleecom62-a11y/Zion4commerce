import { expect, test } from "@playwright/test";

test("home page says what it is and leads to the audit form", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText(/grow your marketplace sales, profitably/i);
  await expect(page.getByText("runs Amazon and TikTok Shop")).toBeVisible();
  await page.getByRole("link", { name: "Get a free audit" }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/free audit/i);
});

test("audit form validates required fields", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
});

test("old /connect link redirects and unknown pages are 404", async ({ page, request }) => {
  await page.goto("/connect");
  await expect(page).toHaveURL(/\/contact$/);
  const res = await request.get("/this-page-does-not-exist");
  expect(res.status()).toBe(404);
});

test("audit form keeps what the visitor typed when a field is missing", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Brand or company").fill("Acme Linen");
  await page.getByLabel("Work email").fill("owner@acme.example");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await expect(page.getByLabel("Brand or company")).toHaveValue("Acme Linen");
  await expect(page.getByLabel("Work email")).toHaveValue("owner@acme.example");
});

test("Zion4TikTok app page is linked from the header and lists the app's features", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Zion4TikTok" }).first().click();
  await expect(page).toHaveURL(/\/zion4tiktok$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Zion4TikTok");
  for (const feature of ["Creator search", "Collaboration invites", "Affiliate links", "Creator sales"]) {
    await expect(page.getByRole("heading", { name: feature, exact: true })).toBeVisible();
  }
  await expect(page.locator("footer address")).toContainText("8 The Green, Ste B");
});

test("ZionAmazon privacy policy is public, titled correctly and links its addresses", async ({ page }) => {
  const res = await page.goto("/zionamazon-privacy");
  expect(res?.status()).toBe(200);
  await expect(page).toHaveTitle("ZionAmazon Privacy Policy | Zion4commerce");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("ZionAmazon Privacy Policy");
  await expect(page.getByText("ZION4DIGITAL LLP (Zion4commerce)")).toBeVisible();
  await expect(page.locator("article h2")).toHaveCount(13);
  await expect(page.locator('article a[href="https://app.zion4commerce.com"]')).toHaveText("https://app.zion4commerce.com");
  await expect(page.locator('article a[href="mailto:arjun@zion4commerce.com"]')).toHaveCount(2);
});
