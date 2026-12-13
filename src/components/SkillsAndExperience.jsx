import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { experiences, skills } from "../constants";
import SectionHeading from "./SectionHeading";
import Education from "./Education";

const fadeUp = {
  initial: { y: 24, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: "easeOut" },
};

const Bullet = ({ segments }) => (
  <li className="flex gap-3">
    <span
      aria-hidden="true"
      className="mt-[11px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-300/80 shadow-[0_0_10px_rgba(125,231,235,0.6)]"
    />
    <p className="font-poppins text-[15px] leading-[26px] text-slate-400">
      {segments.map((segment, index) => (
        <span key={index} className={segment.highlight ? "hl" : undefined}>
          {segment.text}
        </span>
      ))}
    </p>
  </li>
);

const ExperienceCard = ({ organisation, logo, link, positions }) => {
  const [name, ...locationParts] = organisation.split(", ");
  const location = locationParts.join(", ");

  return (
    <motion.article
      {...fadeUp}
      className="glass-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[260px_1fr] lg:gap-12"
    >
      <header className="flex items-start gap-4 self-start lg:sticky lg:top-28 lg:flex-col lg:gap-5">
        <img
          src={logo}
          alt=""
          className="h-14 w-14 flex-shrink-0 rounded-2xl border border-white/10 object-cover"
        />
        <div>
          <h3 className="font-poppins text-[20px] font-semibold leading-[28px] tracking-[-0.01em] text-white">
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 hover:text-teal-100"
              >
                {name}
                <FiArrowUpRight
                  aria-hidden="true"
                  className="text-[16px] text-teal-200/70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ) : (
              name
            )}
          </h3>
          {location && (
            <p className="mt-1 font-poppins text-[13px] text-slate-500">{location}</p>
          )}
        </div>
      </header>

      <div className="flex flex-col gap-8">
        {positions.map((position) => {
          const isCurrent = position.duration.includes("Present");
          return (
            <div key={position.title}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h4 className="font-poppins text-[18px] font-semibold leading-[26px] text-white">
                  {position.title}
                </h4>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-poppins text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    />
                  )}
                  {position.duration}
                </span>
              </div>
              {position.current && (
                <p className="mt-4 flex items-start gap-3 rounded-2xl border border-teal-200/15 bg-teal-200/[0.05] px-4 py-3 font-poppins text-[14px] leading-[22px] text-slate-300">
                  <span className="mt-[1px] flex-shrink-0 rounded-full bg-teal-200/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-100">
                    Now
                  </span>
                  <span>
                    {position.current.map((segment, index) => (
                      <span key={index} className={segment.highlight ? "hl" : undefined}>
                        {segment.text}
                      </span>
                    ))}
                  </span>
                </p>
              )}
              {(position.groups ?? [{ content: position.content }]).map((group, groupIndex) => (
                <div key={group.label ?? groupIndex} className="mt-6">
                  {group.label && (
                    <h5 className="font-poppins text-[12px] font-semibold uppercase tracking-[0.16em] text-teal-100/80">
                      {group.label}
                    </h5>
                  )}
                  <ul className={`${group.label ? "mt-3" : ""} flex flex-col gap-3.5`}>
                    {group.content.map((info, index) => (
                      <Bullet key={index} segments={info.segments} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </motion.article>
  );
};

const EarlierRole = ({ organisation, logo, positions }) => {
  const [name, ...locationParts] = organisation.split(", ");
  const position = positions[0];

  return (
    <motion.details {...fadeUp} className="group glass-card">
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[24px] p-5 sm:px-8 [&::-webkit-details-marker]:hidden">
        <img
          src={logo}
          alt=""
          className="h-12 w-12 flex-shrink-0 rounded-xl border border-white/10 object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="font-poppins text-[17px] font-semibold leading-[24px] text-white">
            {position.title}
            <span className="font-normal text-slate-400"> · {name}</span>
          </p>
          <p className="mt-0.5 font-poppins text-[12px] uppercase tracking-[0.14em] text-slate-500">
            {position.duration}
            {locationParts.length > 0 && ` · ${locationParts.join(", ")}`}
          </p>
        </div>
        <FiChevronDown
          aria-hidden="true"
          className="flex-shrink-0 text-[20px] text-teal-200/80 transition-transform duration-300 group-open:rotate-180"
        />
      </summary>
      <ul className="flex flex-col gap-3.5 px-5 pb-7 pt-1 sm:px-8 md:pl-[88px]">
        {position.content.map((info, index) => (
          <Bullet key={index} segments={info.segments} />
        ))}
      </ul>
    </motion.details>
  );
};

const SkillGroup = ({ title, items, index }) => (
  <motion.div
    {...fadeUp}
    transition={{ ...fadeUp.transition, delay: (index % 3) * 0.08 }}
    className="glass-card p-6"
  >
    <h4 className="font-poppins text-[13px] font-semibold uppercase tracking-[0.16em] text-teal-100/90">
      {title}
    </h4>
    <ul className="mt-5 flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li key={item.id} className="chip">
          {React.createElement(item.icon, { "aria-hidden": true })}
          {item.name}
        </li>
      ))}
    </ul>
  </motion.div>
);

const SkillsAndExperience = () => (
  <section id="skills" className="section-divider pt-16 md:pt-24">
    <SectionHeading
      eyebrow="01 · Experience"
      title="Experience & Skills"
      description="Turning quality into a platform: from automation frameworks to AI evaluation systems that whole engineering teams rely on."
    />

    <div className="flex flex-col gap-6">
      {experiences.slice(0, 1).map((exp) => (
        <ExperienceCard key={exp.organisation} {...exp} />
      ))}
    </div>

    <h3 className="mb-4 mt-10 font-poppins text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-400">
      Earlier roles
    </h3>
    <div className="flex flex-col gap-4">
      {experiences.slice(1).map((exp) => (
        <EarlierRole key={exp.organisation} {...exp} />
      ))}
    </div>

    <Education />

    <div className="mb-6 mt-16">
      <p className="section-eyebrow">Toolkit</p>
      <h3 className="mt-2 font-poppins text-[22px] font-semibold tracking-[-0.01em] text-white">
        What I work with
      </h3>
      <p className="mt-2 max-w-[560px] font-poppins text-[15px] leading-[26px] text-slate-400">
        Grouped by how I use it, starting with the AI quality work I focus on now.
      </p>
    </div>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill, index) => (
        <SkillGroup key={skill.title} index={index} {...skill} />
      ))}
    </div>
  </section>
);

export default SkillsAndExperience;
