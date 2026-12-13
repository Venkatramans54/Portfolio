// Adapter: turns data/portfolio.json (content only) into the shapes this UX renders.
// Edit content in data/portfolio.json. Edit this file only to change how it is presented.
import data from "../../data/portfolio.json";
import { assetMap } from "./assetMap";
import { forChannel, formatDate, isForChannel, toSegments, visibleItems } from "./dataHelpers";
import { iconMap } from "./iconMap";

const CHANNEL = "web";
const { profile, contact } = data;

const asset = (name) => assetMap[name];
const icon = (slug) => iconMap[slug];
const place = (name, city) => (city ? `${name}, ${city}` : name);

export const resumeLink = profile.resumeUrl;
export const callToAction = contact.links.find((link) => link.id === "linkedin").url;

// Navigation is specific to this one-page layout, so it lives here and not in the data.
export const navLinks = [
  { id: "skills", title: "Experience & Skills" },
  { id: "projects", title: "Projects" },
  { id: "contactMe", title: "Contact Me" },
];

export const educationList = data.education.map((entry) => ({
  id: entry.id,
  icon: asset(entry.logo),
  title: place(entry.school, entry.city),
  degree: entry.degree,
  duration: `${formatDate(entry.start)} - ${formatDate(entry.end)}`,
  content1: entry.grade ? `${entry.grade.label}: ${entry.grade.value} / ${entry.grade.scale}` : "",
  content2: entry.note ?? "",
}));

export const skills = data.skills
  .filter((group) => isForChannel(group, CHANNEL))
  .map((rawGroup) => {
    const group = forChannel(rawGroup, CHANNEL);
    return {
      title: group.title,
      items: visibleItems(group.items, CHANNEL).map(({ id, name, icon: slug }) => ({
        id,
        icon: icon(slug),
        name,
      })),
    };
  });

const toContent = (bullets) => bullets.map((bullet) => ({ segments: toSegments(bullet.text) }));

export const experiences = data.experience.map((org) => ({
  organisation: place(org.organisation, org.city),
  logo: asset(org.logo),
  link: org.url,
  positions: org.roles.map((role) => {
    const bullets = visibleItems(role.bullets, CHANNEL);
    const position = {
      title: role.title,
      duration: `${formatDate(role.start)} - ${formatDate(role.end)}`,
    };

    if (role.focus) position.current = toSegments(role.focus);

    if (role.categories) {
      position.groups = role.categories
        .map((category) => ({
          label: category.label,
          content: toContent(bullets.filter((bullet) => bullet.category === category.id)),
        }))
        .filter((group) => group.content.length > 0);
    } else {
      position.content = toContent(bullets);
    }

    return position;
  }),
}));

export const projects = data.projects
  .filter((project) => isForChannel(project, CHANNEL))
  .map((project) => {
    const entry = {
      id: project.id,
      title: project.title,
      github: project.links?.repo ?? "",
      link: project.links?.demo ?? "",
      image: asset(project.image),
      content: project.summary,
      stack: project.stack.map((tech, index) => ({
        id: `${project.id}-stack-${index + 1}`,
        icon: icon(tech.icon),
        name: tech.name,
      })),
    };

    if (project.outcome) entry.outcome = project.outcome;
    if (project.flow) entry.flow = project.flow;
    if (project.caseStudy) entry.caseStudy = project.caseStudy;

    return entry;
  });

export const stats = data.metrics.map((metric) => ({
  id: metric.id,
  value: metric.value,
  suffix: metric.suffix ?? "",
  title: metric.label,
}));

export const socialMedia = [
  { id: "email", label: "Email", icon: icon("mail"), link: `mailto:${contact.email}` },
  ...contact.links.map((link) => ({
    id: link.id,
    label: link.label,
    icon: icon(link.icon),
    link: link.url,
  })),
];

export const aboutMe = {
  name: profile.name,
  heroRole: profile.role,
  tagLinePrimary: `${profile.shortRole} @ ${profile.company}`,
  tagLineSecondary: profile.taglines.join(" | "),
  location: profile.location,
  intro: profile.intro,
};
