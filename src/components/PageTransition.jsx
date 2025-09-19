import { AnimatePresence, motion as Motion } from "framer-motion";

export default function PageTransition({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <Motion.div
          key="page-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] pointer-events-none"
        >
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
          <Motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-lavender to-royal"
          />
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
