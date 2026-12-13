import { motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const SectionHeading = ({ eyebrow, title, description }) => (
  <motion.div
    className="mb-8 max-w-[720px] md:mb-12"
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.6 }}
  >
    <p className="section-eyebrow">{eyebrow}</p>
    <h2 className="mt-3 font-poppins text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-white ss:text-[46px]">
      {title}
    </h2>
    {description && (
      <p className="mt-3 font-poppins text-[16px] leading-[27px] text-slate-400">
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
