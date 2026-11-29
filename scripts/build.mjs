import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const publishFiles = [
  "index.html", "offline.html", "styles.css", "app.js", "admin-products.html",
  "admin-products.js", "guide.css", "site-pages.css", "compass.css", "compass.js", "travel-tools.js", "budget-planner.js", "service-worker-register.js", "manifest.webmanifest", "sw.js", "_headers", "_routes.json"
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of publishFiles) await cp(path.join(root, file), path.join(output, file));
await cp(path.join(root, "public"), path.join(output, "public"), { recursive: true });
await cp(path.join(root, "travel"), path.join(output, "travel"), { recursive: true });
await cp(path.join(root, "compass"), path.join(output, "compass"), { recursive: true });
for (const directory of ["experiences", "style", "journal", "about"]) {
  await cp(path.join(root, directory), path.join(output, directory), { recursive: true });
}
for (const directory of ["privacy", "terms", "safety"]) {
  await cp(path.join(root, directory), path.join(output, directory), { recursive: true });
}

const siteConfig = JSON.parse(await readFile(path.join(root, "site.config.json"), "utf8"));
function normaliseHttpsOrigin(value, label) {
  let parsed;
  try {
    parsed = new URL(String(value || "").trim());
  } catch {
    throw new Error(label + " must be a valid HTTPS origin.");
  }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password ||
      parsed.pathname !== "/" || parsed.search || parsed.hash) {
    throw new Error(label + " must be an HTTPS origin with no path, query or fragment.");
  }
  return parsed.origin;
}
const siteOrigin = normaliseHttpsOrigin(process.env.SITE_ORIGIN || siteConfig.siteOrigin, "SITE_ORIGIN");
const sourceOrigins = [...new Set([
  siteConfig.siteOrigin,
  ...(Array.isArray(siteConfig.replaceableOrigins) ? siteConfig.replaceableOrigins : [])
].map(origin => normaliseHttpsOrigin(origin, "replaceable origin")))];
if (!siteConfig.cloudflarePagesProject || typeof siteConfig.cloudflarePagesProject !== "string") {
  throw new Error("site.config.json must contain the existing Cloudflare Pages project name.");
}

const robots = [
  "User-agent: *",
  "Allow: /",
  "Disallow: /admin-products.html",
  "Disallow: /api/",
  "",
  "Sitemap: " + siteOrigin + "/sitemap.xml",
  ""
].join("\n");

const sitemapPaths = [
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

// Rebase canonical, social and structured-data URLs to the configured origin.
for (const route of sitemapPaths) {
  const relativePage = route === "/" ? "index.html" : path.join(route.slice(1), "index.html");
  const outputPath = path.join(output, relativePage);
  let html = await readFile(outputPath, "utf8");
  for (const sourceOrigin of sourceOrigins) {
    if (sourceOrigin !== siteOrigin) html = html.split(sourceOrigin).join(siteOrigin);
  }
  const staleOrigin = sourceOrigins.find(origin => origin !== siteOrigin && html.includes(origin));
  if (staleOrigin) throw new Error("Public metadata still contains a stale site origin on " + relativePage);
  await writeFile(outputPath, html, "utf8");
}
// Inject the shared PWA manifest and root-scoped service-worker registration into
// every public, indexable entry route. Source pages stay readable and route-specific.
for (const route of sitemapPaths) {
  const relativePage = route === "/" ? "index.html" : path.join(route.slice(1), "index.html");
  const outputPath = path.join(output, relativePage);
  let html = await readFile(outputPath, "utf8");
  const closingHead = html.indexOf("</head>");
  if (closingHead < 0) throw new Error("Public page is missing </head>: " + relativePage);
  const additions = [];
  let changed = false;
  if (!html.includes('<link rel="manifest" href="/manifest.webmanifest">')) {
    additions.push('<link rel="manifest" href="/manifest.webmanifest">');
  }
  if (!html.includes('<script defer src="/service-worker-register.js"></script>')) {
    additions.push('<script defer src="/service-worker-register.js"></script>');
  }
  if (additions.length) {
    html = html.slice(0, closingHead) + additions.join("") + html.slice(closingHead);
    changed = true;
  }

  // Add the Compass to existing navigation groups without duplicating it on
  // the Compass route itself. Keep page, mobile and travel navigation aligned.
  const navigationGroups = [
    { open: '<nav class="page-nav"', close: '</nav>' },
    { open: '<nav class="mobile-nav"', close: '</nav>' },
    { open: '<div class="guide-nav-links"', close: '</div>' }
  ];
  for (const group of navigationGroups) {
    const start = html.indexOf(group.open);
    if (start < 0) continue;
    const closeAt = html.indexOf(group.close, start);
    if (closeAt < 0) continue;
    const end = closeAt + group.close.length;
    let navigation = html.slice(start, end);
    const experiencesLink = '<a href="/experiences/">Experiences</a>';
    if (!navigation.includes('href="/compass/"') && navigation.includes(experiencesLink)) {
      navigation = navigation.replace(experiencesLink, experiencesLink + '<a href="/compass/">Compass</a>');
      html = html.slice(0, start) + navigation + html.slice(end);
      changed = true;
    }
  }
  if (changed) await writeFile(outputPath, html, "utf8");
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapPaths.flatMap(route => [
    "  <url>",
    "    <loc>" + siteOrigin + route + "</loc>",
    "    <changefreq>monthly</changefreq>",
    "    <priority>" + (route === "/" ? "1.0" : route === "/travel/" ? "0.8" : "0.7") + "</priority>",
    "  </url>"
  ]),
  "</urlset>",
  ""
].join("\n");

await writeFile(path.join(output, "robots.txt"), robots, "utf8");
await writeFile(path.join(output, "sitemap.xml"), sitemap, "utf8");

console.log("VELORA site build complete for " + siteOrigin);
