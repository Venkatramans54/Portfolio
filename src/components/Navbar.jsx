import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { close, menu, venkatLogo } from "../assets";
import { navLinks, resumeLink } from "../constants";
import { scrollToSection } from "../lib/helperFunctions";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [activeSection, setActiveSection] = useState(navLinks[0].id);
  const lastScrollY = useRef(0);
  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.scrollY + 160;
      const pageBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 8;

      if (pageBottom) {
        setActiveSection(navLinks[navLinks.length - 1].id);
        return;
      }

      let current = navLinks[0].id;
      navLinks.forEach((nav) => {
        const section = document.getElementById(nav.id);
        if (!section) return;
        const top = section.offsetTop;
        if (marker >= top && marker < top + section.offsetHeight) {
          current = nav.id;
        }
      });
      setActiveSection(current);
    };

    const handleScroll = () => {
      const y = window.scrollY;
      // Hide while reading downward, reveal on any upward scroll.
      setShowNavbar(y < 80 || y < lastScrollY.current || openRef.current);
      lastScrollY.current = y;
      updateActiveSection();
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const goTo = (event, id) => {
    event.preventDefault();
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: showNavbar ? 0 : -100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="site-nav"
    >
      <div className="mx-auto flex h-[68px] w-full items-center justify-between px-6 sm:px-16 xl:max-w-[1280px] xl:px-0">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3"
          aria-label="Venkatraman Sundararajan, back to top"
        >
          <img src={venkatLogo} alt="" className="h-9 w-9" />
          <span className="hidden font-poppins text-[15px] font-semibold tracking-[-0.01em] text-white ss:inline">
            Venkatraman S.
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
          {navLinks.map((nav) => {
            const isActive = activeSection === nav.id;
            return (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                onClick={(event) => goTo(event, nav.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-full px-4 py-2 font-poppins text-[14px] transition-colors duration-200 ${
                  isActive ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full border border-teal-200/20 bg-teal-200/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{nav.title}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden !px-4 !py-2 !text-[13px] sm:inline-flex"
          >
            Resume
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            <img src={open ? close : menu} alt="" className="h-[22px] w-[22px] object-contain" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 px-6 pb-5 pt-3 sm:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((nav) => (
                <li key={nav.id}>
                  <a
                    href={`#${nav.id}`}
                    onClick={(event) => goTo(event, nav.id)}
                    aria-current={activeSection === nav.id ? "true" : undefined}
                    className={`block rounded-xl px-3 py-3 font-poppins text-[16px] ${
                      activeSection === nav.id
                        ? "bg-teal-200/10 text-white"
                        : "text-slate-300"
                    }`}
                  >
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-3 w-full"
            >
              Resume
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
