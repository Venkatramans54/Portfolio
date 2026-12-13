import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { stats } from "../constants";

const CountUp = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref}>
      <span className="sr-only">
        {value.toLocaleString()}
        {suffix}
      </span>
      <span aria-hidden="true">
        {display.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
};

const Stats = () => (
  <motion.section
    aria-label="Impact at a glance"
    className="glass-card mt-6 grid grid-cols-2 gap-x-4 gap-y-8 px-6 py-8 sm:grid-cols-3 md:mt-10 lg:grid-cols-5 lg:gap-x-0 lg:py-9"
    initial={{ y: 24, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    {stats.map((stat, index) => (
      <div
        key={stat.id}
        className={`flex flex-col items-start lg:px-6 ${
          index > 0 ? "lg:border-l lg:border-white/10" : ""
        } ${index === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
      >
        <p className="text-gradient font-poppins text-[38px] font-semibold leading-[1.05] tracking-[-0.02em] ss:text-[44px]">
          <CountUp value={stat.value} suffix={stat.suffix} />
        </p>
        <p className="mt-2 max-w-[180px] font-poppins text-[13px] leading-[19px] text-slate-400">
          {stat.title}
        </p>
      </div>
    ))}
  </motion.section>
);

export default Stats;
