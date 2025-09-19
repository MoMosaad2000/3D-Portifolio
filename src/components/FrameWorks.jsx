// src/components/FrameWorks.jsx
import OrbitingCircles from "./OrbitingCircles";

// ✅ استيراد الأيقونات من src/assets (عدّل الامتداد لو مختلف عندك)
import csharp from "../assets/csharp.svg";
import css3 from "../assets/css3.svg";
import dotnet from "../assets/dotnet.svg";
import git from "../assets/git.svg";
import html5 from "../assets/html5.svg";
import javascript from "../assets/javascript.svg";
import nodejs from "../assets/nodejs.svg";
import reactLogo from "../assets/react.svg";
import tailwindcss from "../assets/tailwindcss.svg";
import mysql from "../assets/sql.png";

const skills = [
    { name: "C#", src: csharp },
    { name: "CSS3", src: css3 },
    { name: ".NET", src: dotnet },
    { name: "Git", src: git },
    { name: "HTML5", src: html5 },
    { name: "JavaScript", src: javascript },
    { name: "Node.js", src: nodejs },
    { name: "React", src: reactLogo },
    { name: "TailwindCSS", src: tailwindcss },
    { name: "MySQL", src: mysql },
];

export function Frameworks() {
    return (
        <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
            {/* المدار الخارجي */}
            <OrbitingCircles iconSize={40}>
                {skills.map((s, i) => (
                    <Icon key={`outer-${i}`} src={s.src} alt={s.name} />
                ))}
            </OrbitingCircles>

            {/* المدار الداخلي */}
            <OrbitingCircles iconSize={28} radius={100} reverse speed={2}>
                {skills.slice().reverse().map((s, i) => (
                    <Icon key={`inner-${i}`} src={s.src} alt={s.name} />
                ))}
            </OrbitingCircles>
        </div>
    );
}

function Icon({ src, alt }) {
    return (
        <img
            src={src}
            alt={alt}
            className="rounded-sm duration-200 hover:scale-110"
            width={32}
            height={32}
            loading="lazy"
        />
    );
}
