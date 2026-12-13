// Generates Resume.md from data/portfolio.json. Do not edit Resume.md by hand.
// Usage: npm run data:resume
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { formatDate } from "../src/constants/dataHelpers.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "data/portfolio.json"), "utf8"));
const { profile, contact } = data;

const has = (item, channel) => !item.channels || item.channels.includes(channel);
const scope = (item) => {
  const web = has(item, "web");
  const resume = has(item, "resume");
  if (web && resume) return "";
  return web ? " *(web only)*" : " *(resume only)*";
};
const plain = (text) => text.replaceAll("**", "");
const period = (start, end) => `${formatDate(start)} - ${formatDate(end)}`;
const lines = [];
const add = (...rows) => lines.push(...rows);

const bulletLines = (bullets, indent = "") =>
  bullets.flatMap((b) => {
    const rows = [`${indent}- ${b.text}${scope(b)}`];
    if (b.variants?.resume?.text) rows.push(`${indent}  - Resume wording: ${b.variants.resume.text}`);
    return rows;
  });

add(
  `# ${profile.name}`,
  "",
  `**${profile.role}, ${profile.company}**`,
  `${profile.location}${profile.timezone ? ` (${profile.timezone})` : ""}`,
  "",
  "> Generated from `data/portfolio.json` by `npm run data:resume`. Edit the JSON, not this file.",
  "> Items marked *(web only)* or *(resume only)* appear in only one channel. Where the two differ, the resume wording is shown under the web wording.",
  "",
  "---",
  "",
  "## 1. Contact & Links",
  "",
  `- Email: ${contact.email}`,
);
if (contact.phone) add(`- Phone: ${contact.phone}${contact.phoneChannels ? ` *(${contact.phoneChannels.join(", ")} only)*` : ""}`);
contact.links.forEach((l) => add(`- ${l.label}: ${l.url}`));
add(`- Resume (Drive): ${profile.resumeUrl}`, `- Location: ${profile.location}`, "", "---", "");

add("## 2. Headline & Taglines", "", `- Role: ${profile.role}`, `- Short: ${profile.shortRole} @ ${profile.company}`);
add(`- Taglines: ${profile.taglines.join(" | ")}`, `- Intro: ${profile.intro}`);
if (profile.seo) add(`- Page title: ${profile.seo.title}`, `- Meta description: ${profile.seo.description}`);
add("", "---", "", "## 3. Professional Summary", "", profile.summary, "", "---", "");

add("## 4. Headline Numbers", "", "| Metric | Value |", "|---|---|");
data.metrics.forEach((m) => add(`| ${m.label} | ${m.value.toLocaleString("en-US")}${m.suffix ?? ""} |`));
add("", "---", "");

add("## 5. Technical Skills", "");
data.skills.forEach((g) => {
  const resumeTitle = g.variants?.resume?.title;
  const title = resumeTitle && resumeTitle !== g.title ? `${g.title} *(resume: ${resumeTitle})*` : g.title;
  add(`### ${title}`, "");
  g.items.forEach((i) => {
    const alt = i.variants?.resume?.name;
    add(`- ${i.name}${alt ? ` *(resume: ${alt})*` : ""}${scope(i)}`);
  });
  add("");
});
add("---", "");

add("## 6. Work Experience", "");
data.experience.forEach((org) => {
  org.roles.forEach((role) => {
    add(
      `### ${role.title}: ${org.organisation}${org.city ? `, ${org.city}` : ""}`,
      `${period(role.start, role.end)}${org.url ? ` · ${org.url}` : ""}`,
      "",
    );
    if (role.focus) add(`**Current focus:** ${plain(role.focus)}`, "");
    if (role.categories) {
      role.categories.forEach((c) => {
        add(`*${c.label}*`, ...bulletLines(role.bullets.filter((b) => b.category === c.id).map((b) => ({ ...b, text: plain(b.text) }))), "");
      });
    } else {
      add(...bulletLines(role.bullets.map((b) => ({ ...b, text: plain(b.text) }))), "");
    }
  });
});
add("---", "");

add("## 7. Projects", "", "Internal HackerRank tools, so there are no public repos unless a link is listed.", "");
data.projects.forEach((p, i) => {
  add(`### 7.${i + 1} ${p.title}${scope(p)}`, "");
  if (p.keywords) add(`- Keywords: ${p.keywords.join(" | ")}`);
  if (p.outcome) add(`- Outcome: ${p.outcome}`);
  add(`- Summary: ${p.summary}`);
  if (p.flow) add(`- Flow: ${p.flow.join(" → ")}`);
  add(`- Stack: ${p.stack.map((s) => s.name).join(", ")}`);
  if (p.links?.repo) add(`- Repo: ${p.links.repo}`);
  if (p.links?.demo) add(`- Demo: ${p.links.demo}`);
  if (p.caseStudy) {
    add("", "Case study:");
    p.caseStudy.forEach((c) => add(`- **${c.title}:** ${c.text}`));
  }
  if (p.bullets?.length) {
    add("", "Detail bullets:");
    p.bullets.forEach((b) => add(`- ${b.text}`));
  }
  add("");
});
add("---", "");

add("## 8. Education", "");
data.education.forEach((e) => {
  add(`- **${e.degree}**, ${e.school}${e.city ? `, ${e.city}` : ""}`, `- ${period(e.start, e.end)}`);
  if (e.grade) add(`- ${e.grade.label}: ${e.grade.value} / ${e.grade.scale}`);
  if (e.note) add(`- ${e.note}`);
});
add("", "---", "");

if (data.writing?.length) {
  add("## 9. Writing & Talks", "");
  data.writing.forEach((w) => add(`- ${w.title ?? JSON.stringify(w)}`));
  add("", "---", "");
}

if (data.meta.notes?.length) {
  add("## Notes", "");
  data.meta.notes.forEach((n) => add(`- ${n}`));
  add("");
}

writeFileSync(join(root, "Resume.md"), lines.join("\n").replace(/\n{3,}/g, "\n\n"));
console.log("Resume.md written");
