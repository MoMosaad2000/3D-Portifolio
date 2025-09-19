import React, { useEffect, useRef } from "react";
import close from "../assets/close.svg";
import arrowUp from "../assets/arrow-up.svg";
import { motion as Motion, AnimatePresence } from "framer-motion";

const ProjectDetails = ({
  open = true,
  title,
  description,
  subDescription = [],
  image,
  tags = [],
  href,
  closeModal,
}) => {
  const scrollBoxRef = useRef(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      if (scrollBoxRef.current) scrollBoxRef.current.scrollTop = 0;
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeModal?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeModal]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
        >
          {/* Close ثابت */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeModal?.();
            }}
            className="fixed right-4 top-4 z-[80] rounded-md bg-black/60 p-2 ring-1 ring-white/20 hover:bg-black/80 focus:outline-none"
            aria-label="Close"
          >
            <img src={close} className="h-5 w-5" alt="" />
          </button>

          {/* صندوق المودال: عمودي + أقصى ارتفاع + سكرول داخلي */}
          <Motion.div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-l from-midnight to-navy shadow-xl flex flex-col"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
          >
            {/* ✅ الصورة بدون قص: object-contain + حد أقصى 60vh */}
            {image && (
              <div className="w-full bg-black/30">
                <img
                  src={image}
                  alt={title}
                  className="mx-auto block h-auto w-full max-h-[60vh] object-contain"
                />
              </div>
            )}

            {/* المحتوى هو اللي بيسكرول */}
            <div ref={scrollBoxRef} className="flex-1 overflow-y-auto p-5">
              <h5 className="mb-2 text-2xl font-bold text-white">{title}</h5>

              {description && (
                <p className="mb-3 text-neutral-300">{description}</p>
              )}

              {Array.isArray(subDescription) &&
                subDescription.map((line, i) => (
                  <p key={i} className="mb-3 text-neutral-400">
                    {line}
                  </p>
                ))}

              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {Array.isArray(tags) &&
                    tags.map((tag) =>
                      tag?.path ? (
                        <img
                          key={tag.id ?? tag.name}
                          src={tag.path}
                          alt={tag.name}
                          className="size-10 rounded-lg"
                          loading="lazy"
                          title={tag.name}
                        />
                      ) : (
                        <span
                          key={tag.id ?? tag.name}
                          className="rounded-md bg-white/10 px-2 py-1 text-sm text-white"
                        >
                          {tag.name}
                        </span>
                      ),
                    )}
                </div>

                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-white/90 hover:opacity-80"
                  >
                    View Project
                    <img src={arrowUp} className="size-4" alt="" />
                  </a>
                ) : null}
              </div>
            </div>
          </Motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetails;
