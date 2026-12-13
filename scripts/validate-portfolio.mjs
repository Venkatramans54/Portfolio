// Checks data/portfolio.json. No dependencies needed.
// If `ajv` is installed it also validates against data/portfolio.schema.json.
// Usage: npm run data:validate
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => JSON.parse(readFileSync(join(root, file), "utf8"));
const data = read("data/portfolio.json");
const errors = [];
const fail = (message) => errors.push(message);

// 1. Optional JSON Schema check
try {
  const { default: Ajv } = await import("ajv");
  const ajv = new Ajv({ allErrors: true });
  const validate = ajv.compile(read("data/portfolio.schema.json"));
  if (!validate(data)) {
    for (const e of validate.errors) fail(`schema: ${e.dataPath ?? e.instancePath} ${e.message}`);
  }
} catch (error) {
  if (error.code !== "ERR_MODULE_NOT_FOUND") throw error;
  console.log("note: ajv not installed, skipped schema check");
}

// 2. Ids must be unique inside each section
const seen = new Map();
const claim = (scope, id, where) => {
  const key = `${scope}:${id}`;
  if (seen.has(key)) fail(`duplicate id "${id}" in ${scope} (${where} and ${seen.get(key)})`);
  else seen.set(key, where);
};
const bullets = (list, scope, where) => list?.forEach((b) => claim(scope, b.id, `${where}/${b.id}`));

data.metrics.forEach((m) => claim("metrics", m.id, m.id));
data.skills.forEach((g) => {
  claim("skill-groups", g.id, g.id);
  g.items.forEach((i) => claim("skill-items", i.id, `${g.id}/${i.id}`));
});
data.experience.forEach((org) => {
  claim("organisations", org.id, org.id);
  org.roles.forEach((role) => {
    claim("roles", role.id, role.id);
    bullets(role.bullets, "bullets", role.id);
  });
});
data.projects.forEach((p) => {
  claim("projects", p.id, p.id);
  bullets(p.bullets, "bullets", p.id);
});
data.education.forEach((e) => claim("education", e.id, e.id));

// 3. References must resolve
const metricIds = new Set(data.metrics.map((m) => m.id));
data.experience.forEach((org) =>
  org.roles.forEach((role) => {
    const categories = new Set((role.categories ?? []).map((c) => c.id));
    role.bullets.forEach((b) => {
      if (b.metric && !metricIds.has(b.metric)) fail(`${b.id}: unknown metric "${b.metric}"`);
      if (role.categories && !categories.has(b.category)) fail(`${b.id}: missing or unknown category "${b.category}"`);
      if (!role.categories && b.category) fail(`${b.id}: has category but role has no categories`);
    });
    if (role.end && role.end < role.start) fail(`${role.id}: end before start`);
  }),
);

// 4. Files and icon slugs must exist
const assetBase = data.meta.assetBase ?? "src/assets";
const assetRefs = [
  ...data.experience.map((o) => o.logo),
  ...data.projects.map((p) => p.image),
  ...data.education.map((e) => e.logo),
].filter(Boolean);
assetRefs.forEach((file) => {
  if (!existsSync(join(root, assetBase, file))) fail(`missing asset ${assetBase}/${file}`);
});

const iconRefs = [
  ...data.skills.flatMap((g) => g.items.filter((i) => !i.channels || i.channels.includes("web")).map((i) => [i.id, i.icon])),
  ...data.projects.flatMap((p) => p.stack.map((s) => [`${p.id}/${s.name}`, s.icon])),
  ...data.contact.links.map((l) => [l.id, l.icon]),
];
const { iconMap } = await import("../src/constants/iconMap.js");
iconRefs.forEach(([where, slug]) => {
  if (!slug) fail(`${where}: web item has no icon`);
  else if (!(slug in iconMap)) fail(`${where}: icon slug "${slug}" is not in src/constants/iconMap.js`);
});

// 5. Every bold marker must be closed
const texts = [
  data.profile.intro,
  ...data.experience.flatMap((o) => o.roles.flatMap((r) => [r.focus, ...r.bullets.flatMap((b) => [b.text, b.variants?.resume?.text])])),
].filter(Boolean);
texts.forEach((t) => {
  if ((t.match(/\*\*/g) ?? []).length % 2) fail(`unbalanced ** in: ${t.slice(0, 60)}...`);
});

if (errors.length) {
  console.error(`${errors.length} problem(s):`);
  errors.forEach((e) => console.error(` - ${e}`));
  process.exit(1);
}
console.log("portfolio.json OK");
