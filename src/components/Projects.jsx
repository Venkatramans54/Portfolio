import React from "react";
import { motion } from "framer-motion";
import { projects } from "../constants";
import SectionHeading from "./SectionHeading";

const setSpotlight = (event) => {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
};

const Project = ({ index, title, image, content, stack, featured, flow, outcome, caseStudy }) => (
  <motion.article
    className={`impact-card spotlight-card flex flex-col rounded-[24px] border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200/40 sm:p-7 ${
      featured ? "lg:col-span-2" : ""
    }`}
    initial={{ y: 28, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: "easeOut" }}
    onMouseMove={setSpotlight}
  >
    <div className="flex items-start justify-between gap-3">
      <img
        src={image}
        alt=""
        className="project-card-logo h-[68px] w-[68px] flex-shrink-0 object-contain"
      />
      <div className="flex items-center gap-3">
        {featured && (
          <span className="rounded-full border border-teal-200/25 bg-teal-200/[0.08] px-3 py-1 font-poppins text-[11px] font-medium uppercase tracking-[0.14em] text-teal-100">
            Featured
          </span>
        )}
        {outcome && (
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-poppins text-[11px] font-medium uppercase tracking-[0.12em] text-slate-300">
            {outcome}
          </span>
        )}
        <span
          aria-hidden="true"
          className="font-poppins text-[13px] font-medium tracking-[0.1em] text-slate-600"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </div>

    <h3
      className={`mt-5 font-poppins font-semibold leading-[1.25] tracking-[-0.015em] text-white ${
        featured ? "text-[26px] lg:text-[30px]" : "text-[21px]"
      }`}
    >
      {title}
    </h3>
    <p
      className={`mt-3 font-poppins text-[15px] leading-[26px] text-slate-400 ${
        featured ? "lg:text-[16px] lg:leading-[28px]" : ""
      }`}
    >
      {content}
    </p>

    {caseStudy && (
      <dl className={`mt-6 grid gap-3 ${featured ? "sm:grid-cols-3" : "grid-cols-1"}`}>
        {caseStudy.map((item) => (
          <div
            key={item.title}
            className={`rounded-2xl border border-white/10 bg-white/[0.03] ${
              featured ? "p-4" : "flex items-baseline gap-3 px-4 py-3"
            }`}
          >
            <dt
              className={`font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-100/90 ${
                featured ? "" : "w-[56px] flex-shrink-0"
              }`}
            >
              {item.title}
            </dt>
            <dd className={`font-poppins text-[14px] leading-[23px] text-slate-400 ${featured ? "mt-2" : ""}`}>
              {item.text}
            </dd>
          </div>
        ))}
      </dl>
    )}

    {flow && (
      <ol
        aria-label="Architecture flow"
        className="mt-6 hidden flex-wrap items-center gap-x-2 gap-y-2 lg:flex"
      >
        {flow.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className="rounded-lg border border-teal-200/15 bg-teal-200/[0.06] px-3 py-1.5 font-poppins text-[12.5px] font-medium text-teal-50">
              {step}
            </span>
            {i < flow.length - 1 && (
              <span aria-hidden="true" className="text-teal-300/60">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    )}

    <ul className="mt-auto flex flex-wrap gap-2 pt-6">
      {stack.map((tech) => (
        <li key={tech.id} className="chip !px-2.5 !py-1.5 !text-[12px]">
          {React.createElement(tech.icon, { "aria-hidden": true })}
          {tech.name}
        </li>
      ))}
    </ul>
  </motion.article>
);

const Projects = () => (
  <section id="projects" className="section-divider pt-16 md:pt-24">
    <SectionHeading
      eyebrow="02 · Projects"
      title="Projects"
      description="Selected builds from my work at HackerRank. These are internal tools, so there are no public repos: here is what each one does and what it moved."
    />
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <Project key={project.id} index={index} featured={index === 0} {...project} />
      ))}
    </div>
  </section>
);

export default Projects;
