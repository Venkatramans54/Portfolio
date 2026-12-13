import React from "react";
import { motion } from "framer-motion";
import { educationList } from "../constants";

const EducationRow = ({ icon, title, degree, duration, content1 }) => {
  const [college, ...place] = title.split(", ");

  return (
    <motion.article
      className="glass-card flex flex-wrap items-center gap-x-5 gap-y-3 p-5 sm:px-8"
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <img
        src={icon}
        alt=""
        className="h-12 w-12 flex-shrink-0 rounded-xl border border-white/10 bg-white object-contain p-1"
      />
      <div className="min-w-0 flex-1 basis-[240px]">
        <p className="font-poppins text-[17px] font-semibold leading-[24px] text-white">
          {degree}
          <span className="font-normal text-slate-400"> · {college}</span>
        </p>
        <p className="mt-0.5 font-poppins text-[12px] uppercase tracking-[0.14em] text-slate-500">
          {duration}
          {place.length > 0 && ` · ${place.join(", ")}`}
        </p>
      </div>
      <p className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-poppins text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
        {content1}
      </p>
    </motion.article>
  );
};

const Education = () => (
  <div id="education" className="scroll-mt-28">
    <h3 className="mb-4 mt-10 font-poppins text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-400">
      Education
    </h3>
    <div className="flex flex-col gap-4">
      {educationList.map((item) => (
        <EducationRow key={item.id} {...item} />
      ))}
    </div>
  </div>
);

export default Education;
