import fs from "node:fs";
import path from "node:path";
import { allPublicPaths, getSeo, SITE_ORIGIN } from "../src/lib/seo";
import { CONTENT_CATEGORIES } from "../src/data/content/categories";

const dir = path.resolve(import.meta.dirname, "../dist/public");
const routes = allPublicPaths();
let count = 0;
for (const route of routes) {
  const seo = getSeo(route);
  const pathname = route === "/" ? "index.html" : `${route.slice(1)}/index.html`;
  const html = fs.readFileSync(path.join(dir, pathname), "utf8");
  if (!html.includes('lang="ko"') || !html.includes('data-ssg="true"') || !html.includes("<h1")) {
    throw new Error(`SSG markup missing: ${route}`);
  }
  if (!html.includes(`<link rel="canonical" href="${seo.canonical}"`)) {
    throw new Error(`Canonical mismatch: ${route}`);
  }
  if (!html.includes('name="description"') || !html.includes('name="robots"')) {
    throw new Error(`Meta missing: ${route}`);
  }
  if (seo.ogType === "article") {
    if (!html.includes('data-testid="description-section"') || !html.includes('data-testid="visualization-panel"') || !html.includes('data-testid="reference-section"')) {
      throw new Error(`Detail body missing: ${route}`);
    }
    const removedHeading = /<h[1-6]\b[^>]*>(?:학습 확인|학습 목표|자주 하는 오해|자주 묻는 질문|FAQ|문제 풀이)<\/h[1-6]>/i;
    if (html.includes('data-testid="learning-check"') || removedHeading.test(html)) {
      throw new Error(`Unexpected quiz or FAQ section: ${route}`);
    }
    if (route.startsWith(`/${CONTENT_CATEGORIES.architecture.path}/`) && !html.includes('data-testid="adoption-section"')) {
      throw new Error(`Architecture adoption cases missing: ${route}`);
    }
  }
  count++;
}
const ads = fs.readFileSync(path.join(dir, "ads.txt"), "utf8").trim();
if (ads !== "google.com, pub-7964524110042064, DIRECT, f08c47fec0942fa0") {
  throw new Error("ads.txt must match the AdSense publisher configured in index.html");
}
const sitemap = fs.readFileSync(path.join(dir, "sitemap.xml"), "utf8");
const sitemapUrls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
const expectedUrls = new Set(routes.map((route) => `${SITE_ORIGIN}${route}`));
for (const url of sitemapUrls) {
  if (!expectedUrls.delete(url)) throw new Error(`Unexpected or duplicate sitemap URL: ${url}`);
}
if (expectedUrls.size > 0) {
  throw new Error(`Missing sitemap URLs: ${Array.from(expectedUrls).join(", ")}`);
}
const robots = fs.readFileSync(path.join(dir, "robots.txt"), "utf8");
const sitemapDirectives = robots.split(/\r?\n/).map((line) => line.trim()).filter((line) => /^Sitemap:/i.test(line));
const [sitemapDirective] = sitemapDirectives;
if (sitemapDirectives.length !== 1 || sitemapDirective !== `Sitemap: ${SITE_ORIGIN}/sitemap.xml`) {
  throw new Error(`robots.txt must point to ${SITE_ORIGIN}/sitemap.xml`);
}
const notFound = fs.readFileSync(path.join(dir, "404.html"), "utf8");
if (!notFound.includes('content="noindex, follow"')) {
  throw new Error("404 must be noindex");
}
const headerClasses = notFound.match(/<header\b[^>]*\sclass="([^"]*)"/)?.[1].split(/\s+/) ?? [];
if (!headerClasses.includes("sticky") || !headerClasses.includes("top-0")) {
  throw new Error("404 must render the shared sticky header");
}
if (!notFound.includes('id="not-found-heading"') || !notFound.includes(">404</span>")) {
  throw new Error("404 must render the error heading and status code");
}
const hasStylesheet = Array.from(notFound.matchAll(/<link\b[^>]*>/g)).some(([link]) =>
  /\srel="stylesheet"/.test(link) && /\shref="[^"]+\.css"/.test(link),
);
if (!hasStylesheet) {
  throw new Error("404 must link to the built stylesheet");
}
if (notFound.includes("adsbygoogle") || notFound.includes("googletagmanager")) {
  throw new Error("404 must omit AdSense and Analytics");
}
console.log(`[SSG validation] ${count} routes checked`);
