import React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaBalanceScale, FaUniversalAccess } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { RiRobot2Fill } from "react-icons/ri";
import { SiKubernetes } from "react-icons/si";
import { aboutMe, resumeLink, socialMedia } from "../constants";
import { profilePic } from "../assets";
import { scrollToSection } from "../lib/helperFunctions";

const spring = { stiffness: 70, damping: 18, mass: 0.9 };

const useDepth = (sx, sy, k) => ({
  x: useTransform(sx, [-0.5, 0.5], [-k, k]),
  y: useTransform(sy, [-0.5, 0.5], [-k * 0.8, k * 0.8]),
});

const floatLoop = (duration, delay = 0) => ({
  animate: { y: [0, -9, 0] },
  transition: { duration, delay, repeat: Infinity, ease: "easeInOut" },
});

const FloatChip = ({ icon, label, depth, className, motionProps }) => (
  <motion.div className={`absolute z-[3] ${className}`} style={depth}>
    <motion.div className="float-chip" {...motionProps}>
      {React.createElement(icon, { "aria-hidden": true })}
      {label}
    </motion.div>
  </motion.div>
);

const Hero = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);

  const glow = useDepth(sx, sy, -16);
  const portrait = useDepth(sx, sy, 10);
  const chipNear = useDepth(sx, sy, 22);
  const chipFar = useDepth(sx, sy, -14);

  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - bounds.left) / bounds.width - 0.5);
    my.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="home"
      className="hero-parallax-scene grid items-center gap-12 py-6 md:grid-cols-[1.1fr_0.9fr] md:gap-8 md:py-10"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
    >
      <div className="relative sm:px-16 px-6 xl:px-0 md:pr-4">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-10 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(51,187,207,0.2)_0%,rgba(51,187,207,0.07)_36%,rgba(51,187,207,0)_72%)] blur-2xl"
          style={glow}
        />

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-poppins text-[18px] font-medium leading-[28px] text-slate-300 sm:text-[20px]">
            Hi there, I&apos;m
          </p>
          <h1 className="mt-1 font-poppins text-[44px] font-semibold leading-[1.06] tracking-[-0.025em] ss:text-[64px] lg:text-[72px]">
            <span className="text-gradient hero-name-glow">{aboutMe.name}</span>
          </h1>
          <div className="hero-role-badge mt-5">
            <span className="hero-role-dot" aria-hidden="true" />
            <span className="hero-role-text">{aboutMe.heroRole}</span>
          </div>
          <p className="mt-3 font-poppins text-[13px] tracking-[0.04em] text-slate-500">
            HackerRank · {aboutMe.location}
          </p>

          <p className="mt-6 max-w-[540px] font-poppins text-[17px] leading-[29px] text-slate-300">
            {aboutMe.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View resume
              <FiArrowUpRight aria-hidden="true" className="text-[17px]" />
            </a>
            <a
              href="#contactMe"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("contactMe");
              }}
              className="btn-ghost"
            >
              Get in touch
            </a>
            <ul className="ml-1 flex items-center gap-2">
              {socialMedia.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.link}
                    target={social.link.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[20px] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200/50 hover:text-teal-100"
                  >
                    {React.createElement(social.icon, { "aria-hidden": true })}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Visual: portrait with orbiting capability chips */}
      <div className="relative mx-auto aspect-square w-full max-w-[420px] px-6 sm:px-0 md:max-w-[500px]">
        <div className="hero-orbit-system pointer-events-none absolute inset-[2%] z-[1]" aria-hidden="true">
          <div className="hero-orbit hero-orbit-a">
            <span className="hero-orbit-node hero-orbit-node-a" />
          </div>
          <div className="hero-orbit hero-orbit-b">
            <span className="hero-orbit-node hero-orbit-node-b" />
          </div>
          <div className="hero-orbit hero-orbit-c">
            <span className="hero-orbit-node hero-orbit-node-c" />
          </div>
        </div>
        <motion.div
          aria-hidden="true"
          className="hero-illustration-spotlight pointer-events-none absolute inset-[8%] z-0 rounded-full"
          style={glow}
        />

        <div className="absolute inset-0 z-[2] flex items-center justify-center">
          <motion.div
            className="relative aspect-square w-[60%]"
            style={portrait}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-portrait-ring" aria-hidden="true" />
            <img
              src={profilePic}
              alt="Portrait of Venkatraman Sundararajan"
              className="h-full w-full rounded-full border border-white/10 object-cover shadow-[0_30px_80px_-30px_rgba(51,187,207,0.6)]"
            />
          </motion.div>
        </div>

        <FloatChip
          icon={FaBalanceScale}
          label="LLM & Agent Evaluation"
          depth={chipNear}
          className="left-[2%] top-[14%]"
          motionProps={floatLoop(5.2)}
        />
        <FloatChip
          icon={RiRobot2Fill}
          label="AI Quality Platforms"
          depth={chipFar}
          className="right-[0%] top-[27%]"
          motionProps={floatLoop(6.1, 0.8)}
        />
        <FloatChip
          icon={FaUniversalAccess}
          label="Accessibility Engineering"
          depth={chipFar}
          className="bottom-[22%] left-[0%] md:bottom-[17%]"
          motionProps={floatLoop(5.6, 1.4)}
        />
        <FloatChip
          icon={SiKubernetes}
          label="Quality Infrastructure"
          depth={chipNear}
          className="bottom-[2%] right-[2%] md:bottom-[8%] md:right-[4%]"
          motionProps={floatLoop(6.6, 0.3)}
        />
      </div>
    </section>
  );
};

export default Hero;
