// Projects.jsx
import { useRef, useState } from "react";
import Project from "../components/Project";
import { myProjects } from "../constants";
import { motion, useMotionValue, useSpring } from "framer-motion"; // ← صح

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 18, stiffness: 140 });
  const springY = useSpring(y, { damping: 18, stiffness: 140 });

  // سموث للحركة بدون ضغط على الـMain thread
  const raf = useRef(null);
  const handleMouseMove = (e) => {
    if (raf.current) cancelAnimationFrame(raf.current);
    const { clientX, clientY } = e;
    raf.current = requestAnimationFrame(() => {
      x.set(clientX + 20);
      y.set(clientY + 20);
    });
  };

  const [preview, setPreview] = useState(null);

  // فالك باك آمن لمسار الصورة (string أو object فيه src)
  const previewSrc =
    typeof preview === "string" ? preview : preview?.src ?? null;

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative c-space section-spacing"
    >
      <h2 className="text-heading">My Selected Projects</h2>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full" />

      {myProjects.map((project) => (
        <Project key={project.id} {...project} setPreview={setPreview} />
      ))}

      {previewSrc && (
        <motion.img
          src={previewSrc}
          alt="project preview"
          className="fixed top-0 left-0 z-[9999] h-56 w-80 rounded-lg object-cover shadow-lg pointer-events-none"
          style={{ x: springX, y: springY }} // يعمل كترجمة (translate) في framer-motion
        />
      )}
    </section>
  );
};

export default Projects;
