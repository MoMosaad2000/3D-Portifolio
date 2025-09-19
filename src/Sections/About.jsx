// src/Sections/About.jsx
import Card from "../components/Card";
import codingPov from "../assets/coding-pov.png";
import dotNet from "../assets/dotnet.svg";
import reactImg from "../assets/react.svg";
import Csharp from "../assets/csharp.svg";
import html5 from "../assets/html5.svg";
import css3 from "../assets/css3.svg";
import git from "../assets/git.svg";
import MySql from "../assets/sql.png";
import tailwind from "../assets/tailwindcss.svg";
import JS from "../assets/javascript.svg";
import { useRef } from "react";
import { Globe } from "../components/Glope";
import CopyEmailButtuon from "../components/CopyEmailButton";
import NodeJS from "../assets/nodejs.svg";
import { Frameworks } from "../components/FrameWorks";

const About = () => {
  const grid2Container = useRef();
  return (
    <section id="about" className="c-space section-spacing">
      <h2 className="text-heading">About Me</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="relative flex items-end grid-default-color grid-1 overflow-hidden">
          <img
            src={codingPov}
            alt="Coding point of view"
            className="absolute scale-[1.75] -right-20 -top-4 md:scale-[3] lg:scale-[2.5]"
            loading="lazy"
          />
          <div className="z-10 space-y-2">
            <p className="headtext">Hi, I'm Mohamed Mosaad</p>
            <p className="subtext">
              Over the last 3 years, I developed my frontend and backend dev
              skills to deliver dynamic software and web applications.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-evets-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>

        {/* Grid 2 */}
        <div className="grid-default-color grid-2 relative">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="absolute text-5xl text-gray-500">
              CODE IS CRAFT
            </p>

            <Card style={{ rotate: "90deg", bottom: "30%", left: "70%" }} text="Design Principles" containerRef={grid2Container} />
            <Card style={{ rotate: "-45deg", top: "55%", left: "0%" }} text="SOLID" containerRef={grid2Container} />
            <Card style={{ rotate: "-30deg", top: "60%", left: "45%" }} text="Design Patterns" containerRef={grid2Container} />
            <Card style={{ rotate: "20deg", top: "10%", left: "30%" }} text="RESTful API" containerRef={grid2Container} />
            <Card style={{ rotate: "55deg", top: "35%", left: "20%" }} image={MySql} containerRef={grid2Container} />
            <Card style={{ rotate: "25deg", top: "20%", left: "60%" }} image={dotNet} containerRef={grid2Container} />
            <Card style={{ rotate: "35deg", top: "70%", left: "60%" }} image={reactImg} containerRef={grid2Container} />
            <Card style={{ rotate: "45deg", bottom: "10%", left: "30%" }} image={Csharp} containerRef={grid2Container} />
            <Card style={{ rotate: "-55deg", top: "70%", left: "10%" }} image={css3} containerRef={grid2Container} />
            <Card style={{ rotate: "65deg", bottom: "50%", left: "5%" }} image={html5} containerRef={grid2Container} />
            <Card style={{ rotate: "75deg", bottom: "20%", left: "90%" }} image={git} containerRef={grid2Container} />
            <Card style={{ rotate: "5deg", top: "5%", left: "80%" }} image={tailwind} containerRef={grid2Container} />
            <Card style={{ rotate: "5deg", top: "5%", left: "18%" }} image={JS} containerRef={grid2Container} />
            <Card style={{ rotate: "5deg", top: "35%", left: "38%" }} image={NodeJS} containerRef={grid2Container} />
          </div>
        </div>

        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[50%]" />
          <p className="feadtext">Time Zone</p>
          <p className="subtext">I'm based in KSA, and open to remote work worldwide.</p>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>

        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Do you want to start a project or book a course together ?
            </p>
            <CopyEmailButtuon />
          </div>
        </div>

        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headText">Teck Stack</p>
            <p className="subtext">
              I specialize in a variety of languages, frameworks, and tools taht
              allow me to build robust and scalable applications
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
