import React from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
} from "framer-motion";
import styles from "./style";

import {
  Navbar,
  Hero,
  Stats,
  SkillsAndExperience,
  Footer,
  Projects,
  Loading,
  BackToTop,
} from "./components";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-cyan-200 via-teal-300 to-cyan-500"
      style={{ scaleX }}
    />
  );
};

const App = () => {
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell bg-primary w-full overflow-hidden">
        <div className="site-aurora" aria-hidden="true" />
        <div className="site-grain pointer-events-none fixed inset-0 z-[1]" />
        <AnimatePresence>
          {isLoading ? (
            <Loading key="loading" />
          ) : (
            <motion.main
              key="content"
              className="relative z-[2]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <ScrollProgress />
              <Navbar />

              <div className={`${styles.paddingX} ${styles.flexCenter} pt-[88px] md:pt-[104px]`}>
                <div className={`${styles.boxWidth}`}>
                  <Hero />
                  <Stats />
                </div>
              </div>

              <div className={`${styles.flexCenter} ${styles.paddingX}`}>
                <div className={`${styles.boxWidth}`}>
                  <SkillsAndExperience />
                  <Projects />
                </div>
              </div>

              <Footer />
              <BackToTop />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default App;
