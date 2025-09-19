// components/Project.jsx
import React, { useState } from "react";
import arrowRight from "../assets/arrow-right.svg";
import ProjectDetails from "./ProjectDetails";

const Project = ({
  title,
  description,
  subDescription,
  href,
  image,
  tags,
  setPreview,
}) => {
  const [open, setOpen] = useState(false);

  // دايماً ابعت string للمعاينة
  const previewSrc = typeof image === "string" ? image : image?.src ?? null;

  return (
    <>
      <div
        className="group flex w-full flex-wrap items-center justify-between gap-6 py-10 sm:flex-nowrap"
        onMouseEnter={() => setPreview(previewSrc)}
        onMouseLeave={() => setPreview(null)}
      >
        <div className="min-w-0">
          <p className="truncate text-2xl text-white">{title}</p>
          <div className="mt-2 flex flex-wrap gap-3 text-neutral-400">
            {Array.isArray(tags) &&
              tags.map((tag) => (
                <span key={tag.id ?? tag.name} className="text-sm">
                  {tag.name}
                </span>
              ))}
          </div>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-sm hover:opacity-80"
        >
          Read More
          <img src={arrowRight} className="w-5" alt="" />
        </button>
      </div>

      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />

      <ProjectDetails
        open={open}
        title={title}
        description={description}
        subDescription={subDescription}
        image={image}
        tags={tags}
        href={href}
        closeModal={() => setOpen(false)}
      />
    </>
  );
};

export default Project;
