import { test, expect } from "@playwright/test";

const routes = [
  "/",
  "/travel/",
  "/travel/india-arrival-ready/",
  "/travel/first-international-trip/",
  "/travel/budget-planner/",
  "/experiences/",
  "/compass/",
  "/style/",
  "/journal/",
  "/journal/postcards-from-blue-hour/",
  "/journal/small-gestures/",
  "/journal/a-night-with-no-itinerary/",
  "/about/",
  "/privacy/",
  "/terms/",
  "/safety/"
];

test("all published routes load without horizontal overflow or uncaught page errors", async ({ page }) => {
  const runtimeErrors = [];
  page.on("pageerror", error => runtimeErrors.push(error.message));

  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), "HTTP status for " + route).toBe(200);
    await expect(page.locator("h1"), "one primary heading on " + route).toHaveCount(1);
    await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
    const layout = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth
    }));
    expect(
      Math.max(layout.documentWidth, layout.bodyWidth),
      "horizontal overflow on " + route + " at " + layout.viewportWidth + "px"
    ).toBeLessThanOrEqual(layout.viewportWidth + 1);
  }

  expect(runtimeErrors, "uncaught browser JavaScript errors").toEqual([]);
});

test("mobile navigation opens and its Travel link works", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile-"), "Mobile menu acceptance runs at mobile viewports.");
  await page.goto("/");
  const menuButton = page.locator("#menuToggle");
  const mobileNav = page.locator("#mobileNav");
  await expect(menuButton).toBeVisible();
  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await expect(mobileNav).toBeVisible();
  await mobileNav.locator('a[href="/travel/"]').click();
  await expect(page).toHaveURL(/\/travel\/$/);
  await expect(page.locator("h1")).toContainText("Go further");
});

test("planner → budget → preparation checklist works and keeps the next-step handoff minimal", async ({ page }) => {
  // Test-only observer: record the contents of the preparation handoff without
  // changing the app's localStorage values or sending them anywhere.
  await page.context().addInitScript(() => {
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key === "velora-preparation-handoff-v1") {
        try { sessionStorage.setItem("__velora_qa_prep_handoff", value); } catch {}
      }
      return originalSetItem.call(this, key, value);
    };
  });

  await page.goto("/experiences/");
  await page.locator("#planDestination").fill("Goa");
  await page.locator("#planOccasion").selectOption("anniversary");
  await page.locator("#planDuration").selectOption("3");
  await page.locator("#planTravellers").fill("2");
  await page.locator("#planStyle").selectOption({ label: "Beach & coast" });
  await page.locator("#planBudgetAmount").fill("50000");
  await page.locator("#planBudgetCurrency").selectOption("INR");
  await page.locator('#plannerForm button[type="submit"]').click();

  const result = page.locator("#plannerResult");
  await expect(result).toBeVisible();
  await expect(result).toContainText("Your 3-day journey for two");
  await expect(result).toContainText("Goa");

  await page.locator("#saveItinerary").click();
  await page.locator("#savedOpen").click();
  await expect(page.locator("#savedDialog")).toBeVisible();
  await expect(page.locator("#savedItems")).toContainText("Anniversary / milestone");
  await page.locator("#savedClose").click();

  await page.locator("#continueBudget").click();
  await expect(page).toHaveURL(/\/travel\/budget-planner\/$/);
  await expect(page.locator("#plannerContextNote")).toBeVisible();
  await expect(page.locator("#plannerContextText")).toContainText("Goa");
  await expect(page.locator("#plannerContextText")).toContainText("3 days");
  await expect(page.locator("#plannerContextText")).toContainText("2 travellers");
  await expect(page.locator("#budgetDays")).toHaveValue("3");
  await expect(page.locator("#budgetTravellers")).toHaveValue("2");
  await expect(page.locator("#budgetLimit")).toHaveValue("50000");
  await expect(page.locator("#budgetCurrency")).toHaveValue("INR");

  const costs = {
    costFlights: "8000",
    costStay: "9000",
    costTransport: "3000",
    costFood: "500",
    costActivities: "600",
    costInsurance: "500",
    costConnectivity: "300",
    costOther: "700"
  };
  for (const [id, value] of Object.entries(costs)) await page.locator("#" + id).fill(value);
  await expect(page.locator("#contingencyValue")).toHaveText("10%");
  await page.locator('#budgetForm button[type="submit"]').click();
  await expect(page.locator("#estimatedTotal")).toContainText("28,270");
  await expect(page.locator("#budgetNextStep")).toBeVisible();

  await page.locator("#budgetSave").click();
  await expect(page.locator("#budgetStatus")).toContainText("Draft saved on this device");
  await page.locator("#costFlights").fill("0");
  await page.locator("#budgetLoad").click();
  await expect(page.locator("#costFlights")).toHaveValue("8000");
  await expect(page.locator("#budgetStatus")).toContainText("Saved draft loaded from this device");

  await page.locator('[data-prep-route="india-arrival-ready"]').click();
  await expect(page).toHaveURL(/\/travel\/india-arrival-ready\/$/);
  await expect(page.locator(".plan-context-note")).toBeVisible();
  await expect(page.locator(".plan-context-note")).toContainText("Goa · 3 days · 2 travellers");

  const preparationHandoff = await page.evaluate(() => {
    try { return JSON.parse(sessionStorage.getItem("__velora_qa_prep_handoff") || "null"); }
    catch { return null; }
  });
  expect(preparationHandoff).not.toBeNull();
  expect(Object.keys(preparationHandoff).sort()).toEqual([
    "createdAt", "days", "destination", "path", "travellers", "version"
  ]);
  expect(preparationHandoff).toMatchObject({
    version: 1,
    path: "india-arrival-ready",
    destination: "Goa",
    days: 3,
    travellers: 2
  });
  expect(await page.evaluate(() => localStorage.getItem("velora-preparation-handoff-v1"))).toBeNull();

  const firstChecklistItem = page.locator('[data-check-id="passport-visa"]');
  await firstChecklistItem.check();
  await expect(page.locator("[data-check-count]")).toHaveText("1");
  await page.reload();
  await expect(page.locator('[data-check-id="passport-visa"]')).toBeChecked();
  await expect(page.locator("[data-check-count]")).toHaveText("1");
});

test("Compass creates a useful personal blueprint and saves only on explicit request", async ({ page }) => {
  const apiRequests = [];
  page.on("request", request => {
    try {
      if (new URL(request.url()).pathname.startsWith("/api/")) apiRequests.push(request.url());
    } catch {}
  });

  await page.goto("/compass/");
  await expect(page.locator("h1")).toContainText("Find your");
  await expect(page.locator("#compassSavedPanel")).toBeHidden();

  await page.locator('input[name="focus"][value="calm"]').check();
  await page.locator('input[name="settings"][value="nature"]').check();
  await page.locator('input[name="settings"][value="city"]').check();
  await page.locator('input[name="settings"][value="coast"]').check();
  await expect(page.locator('input[name="settings"][value="coast"]')).not.toBeChecked();
  await page.locator('input[name="settings"][value="city"]').uncheck();
  await page.locator('input[name="company"][value="one"]').check();
  await page.locator('input[name="pace"][value="slow"]').check();
  await page.locator('input[name="planning"][value="light"]').check();
  await page.locator('input[name="priorities"][value="quiet"]').check();

  await page.locator('#compassForm button[type="submit"]').click();
  await expect(page.locator("#compassResult")).toBeVisible();
  await expect(page.locator("#compassResultTitle")).toHaveText("The Quiet Curator");
  await expect(page.locator("#compassResultSummary")).toContainText("nature & open space");
  await expect(page.locator("#compassFirstMove")).toContainText("For nature-led time");
  expect(await page.evaluate(() => localStorage.getItem("velora.compass.blueprint.v1"))).toBeNull();
  expect(page.url()).not.toContain("focus=");

  await page.locator("#saveBlueprint").click();
  await expect(page.locator("#saveBlueprint")).toBeDisabled();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("velora.compass.blueprint.v1")));
  expect(stored).toMatchObject({
    version: 1,
    answers: { focus: "calm", settings: ["nature"], company: "one", pace: "slow", planning: "light", priorities: ["quiet"] },
    profile: { title: "The Quiet Curator" }
  });

  await page.reload();
  await expect(page.locator("#compassSavedPanel")).toBeVisible();
  await page.locator("#loadSavedBlueprint").click();
  await expect(page.locator("#compassResultTitle")).toHaveText("The Quiet Curator");
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#exportBlueprint").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("velora-experience-blueprint.txt");

  await page.locator("#clearSavedBlueprint").click();
  await expect(page.locator("#compassSavedPanel")).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem("velora.compass.blueprint.v1"))).toBeNull();
  expect(apiRequests).toEqual([]);
});

test("style studio returns usable local styling notes", async ({ page }) => {
  await page.goto("/style/");
  await page.locator("#styleOccasion").selectOption({ label: "Beach day" });
  await page.locator("#styleDirection").selectOption({ label: "Relaxed and refined" });
  await page.locator("#styleWeather").selectOption({ label: "Warm & sunny" });
  await page.locator('#styleStudio button[type="submit"]').click();
  await expect(page.locator("#styleResult")).toBeVisible();
  await expect(page.locator("#styleResult")).toContainText("breathable");
});

test("Service Worker can open a cached Travel route after network loss", async ({ page, context }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Offline cache smoke runs once on desktop Chromium.");
  await page.goto("/");
  const workerUrl = await page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) return "";
    const registration = await navigator.serviceWorker.ready;
    return registration.active?.scriptURL || "";
  });
  expect(workerUrl).toContain("/sw.js");

  await page.reload();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, { timeout: 15000 });
  await context.setOffline(true);
  try {
    const response = await page.goto("/travel/", { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText("Go further");
  } finally {
    await context.setOffline(false);
  }
});
