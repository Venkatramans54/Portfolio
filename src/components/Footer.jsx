import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { socialMedia, aboutMe, callToAction, resumeLink } from "../constants";
import SectionHeading from "./SectionHeading";

const Footer = () => {
  const email = socialMedia.find((item) => item.label === "Email");
  const github = socialMedia.find((item) => item.label === "GitHub");
  const address = email?.link.replace("mailto:", "");
  const focusAreas = aboutMe.tagLineSecondary.split(" | ");

  return (
    <footer id="contactMe" className="section-divider px-6 pt-16 sm:px-16 md:pt-24">
      <div className="mx-auto w-full xl:max-w-[1280px]">
        <motion.div
          className="glass-card relative overflow-hidden px-6 py-10 sm:px-12 sm:py-14"
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div
            aria-hidden="true"
            className="parallax-glow pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_center,rgba(51,187,207,0.28),rgba(51,187,207,0)_70%)] blur-2xl"
          />
          <div className="relative">
            <SectionHeading
              eyebrow="03 · Contact"
              title="Let’s build quality that scales."
              description={`${aboutMe.tagLinePrimary}, based in ${aboutMe.location} (IST). Happy to talk about AI quality engineering, evaluation platforms, and accessibility.`}
            />

            <ul className="-mt-2 mb-8 flex flex-wrap gap-2.5">
              {focusAreas.map((area) => (
                <li key={area} className="chip">
                  {area}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              {email && (
                <a href={email.link} className="btn-primary">
                  {address}
                  <FiArrowUpRight aria-hidden="true" className="text-[17px]" />
                </a>
              )}
              <a href={resumeLink} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Resume
              </a>
              <a href={callToAction} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <AiFillLinkedin aria-hidden="true" className="text-[18px]" />
                LinkedIn
              </a>
              {github && (
                <a href={github.link} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <AiFillGithub aria-hidden="true" className="text-[18px]" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col items-start justify-between gap-2 py-8 font-poppins text-[13px] text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {aboutMe.name}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
