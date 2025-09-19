import { motion as Motion, AnimatePresence } from "motion/react";

const Alert = ({ type = "success", text = "" }) => {
  const variants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -10, scale: 0.98 },
  };

  return (
    <AnimatePresence>
      <Motion.div
        role="status"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={variants}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="fixed bottom-6 right-6 z-[9999]"
      >
        <div
          className={`flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg
            ${type === "danger" ? "bg-red-800 text-red-50" : "bg-royal text-white"}`}
        >
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-semibold
              ${type === "danger" ? "bg-red-500/80" : "bg-lavender/90 text-primary"}`}
          >
            {type === "danger" ? "Failed" : "Success"}
          </span>
          <p className="text-sm">{text}</p>
        </div>
      </Motion.div>
    </AnimatePresence>
  );
};

export default Alert;
