import { contentData } from "../src/data/content";
import { CONTENT_CATEGORIES, categoryForPath } from "../src/data/content/categories";
import { VISUALIZER_REGISTRY } from "../src/visualizations/registry";
import { getContentReferences } from "../src/data/content/references";

const keys = new Set<string>();
const errors: string[] = [];
let relatedCount = 0;
for (const item of contentData) {
  const key = `${item.category}:${item.slug}`;
  if (keys.has(key)) errors.push(`Duplicate content: ${key}`);
  keys.add(key);
  if (!item.title.trim() || !item.description.trim() || !item.examples.length) {
    errors.push(`Missing required explanatory content: ${key}`);
  }
  if (!item.keyTakeaways?.length) {
    errors.push(`Missing key takeaways: ${key}`);
  }
  const references = getContentReferences(item);
  if (item.category === "failure" && (!item.steps?.length || !references.length)) {
    errors.push(`Failure needs stages and references: ${key}`);
  }
  if (item.category === "architecture") {
    if (item.steps?.length) {
      errors.push(`Architecture must not use sequential steps: ${key}`);
    }
    if (!item.adoptionCases?.length) {
      errors.push("Architecture needs sourced adoption cases: " + key);
    }
    if (!references.length) {
      errors.push("Architecture needs public documentation references: " + key);
    }
    for (const [index, adoption] of (item.adoptionCases ?? []).entries()) {
      if (![adoption.region, adoption.organization, adoption.useCase, adoption.sourceTitle].every((field) => field.trim()) ||
          !/^https:\/\/[^\s]+$/.test(adoption.sourceUrl) || !/^\d{4}-\d{2}-\d{2}$/.test(adoption.verifiedAt)) {
        errors.push("Invalid architecture adoption case: " + key + " #" + (index + 1));
      }
    }
  }
  for (const reference of references) {
    if (!reference.title.trim() || !/^https:\/\/[^\s]+$/.test(reference.url)) {
      errors.push(`Invalid reference: ${key}`);
    }
  }
  const path = CONTENT_CATEGORIES[item.category].path;
  if (!VISUALIZER_REGISTRY[path]?.[item.slug]) errors.push(`No visualization: ${key}`);
}
for (const item of contentData) {
  for (const rel of item.related ?? []) {
    relatedCount++;
    if (!keys.has(`${rel.category}:${rel.slug}`)) {
      errors.push(`Broken related link: ${item.slug} -> ${rel.category}:${rel.slug}`);
    }
  }
}
for (const [path, components] of Object.entries(VISUALIZER_REGISTRY)) {
  for (const slug of Object.keys(components)) {
    const category = categoryForPath(path);
    if (!keys.has(`${category}:${slug}`)) errors.push(`Unlinked visualization: ${path}/${slug}`);
  }
}
if (errors.length) throw new Error(errors.join("\\n"));
console.log(`[Content audit] ${contentData.length} content items, ${relatedCount} related links, all registered`);
