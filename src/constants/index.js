// src/constants/index.js

// ✅ صور المشاريع من src/assets/projects
import inventory from "../assets/projects/inventory.png";
import almakenCover from "../assets/projects/almaken.png";
import netflixBanner from "../assets/projects/movieapp.png";

import eCommerce from "../assets/projects/eCommerce.png";
import arkaan from "../assets/projects/arkaan.png";

// ✅ الأيقونات المتاحة من src/assets/logos
import csharp from "../assets/logos/csharp.svg";
import css3 from "../assets/logos/css3.svg";
import dotnet from "../assets/logos/dotnet.svg";

import mongodb from "../assets/logos/mongo.png";

import html5 from "../assets/logos/html5.svg";
import javascript from "../assets/logos/javascript.svg";
import nodejs from "../assets/logos/nodejs.svg";
import reactLogo from "../assets/logos/react.svg";
// import tailwindcss from "../assets/logos/tailwindcss.svg";
import bootstrap from "../assets/logos/bootstrap.svg";
import azure from "../assets/logos/azure.svg";
import sql from "../assets/logos/sql.png";
import whatsapp from "../assets/socials/whatsapp.svg";
import linkedin from "../assets/socials/linkedin.svg";
import youtube from "../assets/socials/youtube.png";
import tiktok from "../assets/socials/tikto.svg";

// ملاحظة: لو ضفت لوجوهات إضافية، استوردها هنا بنفس الطريقة (مثلاً auth0.svg, sqlite.svg, ...)

export const myProjects = [
{
  id: 1,
  title: "Inventory & Accounting Management System",
  description:
    "A full-stack accounting and inventory management system designed to handle product coding, stock movements across warehouses, purchase invoices, sales orders, cost calculation, and comprehensive reporting. Built to streamline operations and provide accurate financial insights.",
  subDescription: [
    "Developed with .NET Core API as the backend and React for the frontend, ensuring performance and scalability.",
    "Implemented stock management with product coding, warehouse transfers, and FIFO logic for accurate costing.",
    "Integrated accounting modules to manage purchase invoices, sales orders, operation orders, and automated product pricing.",
    "Designed a responsive UI with Bootstrap and React, providing an intuitive experience across devices.",
    "Database powered by MySQL with Azure hosting for reliability and cloud scalability.",
    "Comprehensive reports for stock levels, product costs, and financial tracking."
  ],
  href: "",
  logo: "",
  image: inventory,
  tags: [
    { id: 1, name: ".NET Core", path: dotnet },
    { id: 2, name: "React", path: reactLogo },
    { id: 3, name: "Bootstrap", path: bootstrap },
    { id: 4, name: "JavaScript", path: javascript },
    { id: 5, name: "MySQL", path: sql },
    { id: 6, name: "Azure", path: azure },
    { id: 7, name: "cSharp", path: csharp }
  ],
},
{
  id: 2,
  title: "E-Commerce Store",
  description:
    "A full-stack fashion e-commerce website built with React, Node.js (Express) and MongoDB. The UI is crafted with styled-components and vanilla CSS for a clean, professional storefront.",
  subDescription: [
    "Responsive storefront with category pages and product detail views.",
    "Catalog browsing by categories with filters for color and size (and price where applicable).",
    "Cart with quantity controls, persisted state, and order summary.",
    "Secure checkout integrated with Stripe payment methods (test mode ready).",
    "API built on Node.js/Express with MongoDB for products, categories, and orders.",
    "Design system implemented via styled-components: themes, reusable UI primitives."
  ],
  href: "",
  logo: "",
  image: eCommerce,
  tags: [
    { id: 1, name: "React", path: reactLogo },
    { id: 2, name: "JavaScript", path: javascript },
    { id: 3, name: "Node.js", path: nodejs },
    { id: 4, name: "MongoDB", path: mongodb },
    { id: 5, name: "CSS3 / styled-components", path: css3 }
  ],
},
 {
  id: 3,
  title: "Landing page for a construction and contracting company",
    description:
    "A fully responsive landing page optimized for mobile devices, showcasing the company's identity in a clear and simple way. It highlights services, projects, and client trust, providing a lightweight and professional experience that helps potential customers understand the brand and take action.",
  subDescription: [
    "Fully responsive and optimized for mobile, tablet, and desktop.",
    "Clear information architecture with dedicated sections for services, projects, and contact.",
    "Custom hero section with a dedicated cover reflecting the company's brand identity.",
    "Built with React 18, styled-components, and modern JavaScript (ES202x).",
    "Performance optimized: compressed images (WebP) and lazy-loading for media assets."
  ],
  href: "",
  logo: "",
  image: almakenCover,
  tags: [
    { id: 1, name: "React", path: reactLogo },
    // لو عندك أيقونة styled-components استبدل السطر اللي تحت باللي بعده:
    { id: 2, name: "CSS / Styled-Components" ,path:css3},
    // { id: 2, name: "styled-components", path: styledComponentsLogo },
    { id: 3, name: "JavaScript", path: javascript }
  ]
}

  ,

{
  id: 4,
  title: "Netflix Movie App",
  description:
    "A modern movie web app inspired by Netflix. It features a dynamic hero banner that changes on each refresh, categorized rows with horizontal scrolling, a sticky top navigation that turns solid on scroll, and instant trailer playback when selecting a movie poster.",
  subDescription: [
    "Displays the latest movies grouped by categories (Originals, Trending, Top Rated, etc.).",
    "Clicking a poster opens the trailer player directly within the page.",
    "Sticky, transparent navbar that becomes solid black after scrolling.",
    "Randomized hero cover every time the page is refreshed.",
    "Built with clean, maintainable components and a focus on smooth UX."
  ],
  href: "",
  logo: "",
  image: netflixBanner,
  tags: [
    // If you imported a Bootstrap logo, replace the first line with:
    // { id: 1, name: "Bootstrap", path: bootstrapLogo },
    { id: 1, name: "Bootstrap"  , path:bootstrap},
    { id: 2, name: "React", path: reactLogo },
    { id: 3, name: "JavaScript", path: javascript },
    { id: 4, name: "CSS", path: css3 }
  ]
},

{
  id: 5,
  title: "Commercial Real-Estate Website",
  description:
    "Responsive front-end for a corporate real-estate website (part of a full-stack ASP.NET Web Forms app). I delivered the UI layer.",
  subDescription: [
    "Mobile-first and fully responsive with RTL support.",
    "Clear IA: company profile, services for sale, and a Request-a-Service lead form.",
    "Interactive Google Map section showing the office location.",
    "Showcase of verified certificates/approvals and testimonials.",
    "Built with HTML5, CSS3 and vanilla JavaScript; layout & components via Bootstrap. Server-side powered by C#.",
  ],
  href: "",
  logo: "",
  image: arkaan,
  tags: [
    { id: 1, name: "HTML5", path: html5 },
    { id: 2, name: "CSS3", path: css3 },
    { id: 3, name: "JavaScript", path: javascript },
    { id: 4, name: "Bootstrap", path: bootstrap },
    { id: 5, name: "C#", path: csharp },
  ],
}
];

export const mySocials = [
  {
    name: "WhatsApp",
    href: "https://wa.me/201154086176",
    image: whatsapp,
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/mohameed-mosaad-gad-elhak/",
    image: linkedin,
  },
  {
    name: "Youtube",
    href: "https://www.youtube.com/channel/UCFWFyEPwvTj3gAnBqHB23uA",
    image: youtube,
  },
   {
    name: "Tik Tok",
    href: "https://www.tiktok.com/@mohameedmosaad55",
    image: tiktok,
  },
];
export const experiences = [
  {
    title: "ITI Diploma (Front-End & Cross-Mobile App Development)",
    job: "Trainee",
    date: "2023–2024",
    contents: [
      "✅Learned front-end fundamentals and cross-platform mobile development (Flutter, React, Node.js, HTML/CSS/JS).",
      "✅Built fully responsive web apps and practiced mobile UI patterns.",
      "✅Applied every course through a hands-on project to reinforce concepts.",
      "✅Gained teamwork, Git workflow, and collaborative problem-solving skills.",
      "✅Acquired company-like experience by delivering a capstone project in collaboration with industry partners."
    ],
  },
  {
    title: "Coding Instructor (Part-Time)",
    job: "iSchool",
    date: "Jun 2024 – Sep 2024",
    contents: [
      "✅Delivered coding classes as part of the MCIT ‘Digital Egypt’ initiative for students aged 9–15.",
      "✅Explained programming concepts with age-appropriate methods and multiple learning styles.",
      "✅Acted as class facilitator across grades, covering web, mobile apps, and game design foundations."
    ],
  },
  {
    title: "Full-Stack Developer",
    job: "Investment Group – Kingdom of Saudi Arabia",
    date: "Jan 2025 – Present",
    contents: [
      "✅Co-founder & sole software developer for Arikah Farah Factory: designed and built the commercial accounting system (inventory, warehouses, item coding, reporting).",
      "✅Developed and maintained corporate websites and landing pages for the group’s construction and real-estate companies.",
      "✅Contributed to marketing as the owner of the e-commerce sales channel, optimizing online sales flows and content."
    ],
  },
  {
    title: "Content Creator",
    job: "YouTube (React & Front-End)",
    date: "Sep 2025 – Present",
    contents: [
      "✅Create Arabic tutorials on React and modern front-end practices for graduates and CS/Engineering students.",
      "✅Focus on trending React patterns and project ideas that help learners build distinctive, non-generic portfolios.",
      "✅Provide interview preparation guidance and practical tips to get job-ready."
    ],
  },
];

export const reviews = [
  { name: "Souad", username: "@مدير تنفيذي", body: "أي شئ بيخص البرمجة فهو تحت تصرفك بثق بشغلك ورأيك", img: "https://robohash.org/jack" },
  { name: "Abo Rakan", username: "@مدير عام ومستثمر", body: "ماشاء الله عليك يابني انا اشوفك سالك في البرمجة وشغلك ممتاز", img: "https://robohash.org/jill" },
  { name: "Mazen", username: "@مدير تنفيذي", body: "تسلم أيدك محمد انت بتبذل مجهود رهيب وشغلك كتير رائع", img: "https://robohash.org/john" },
  { name: "Abdelbaset", username: "@محاسب", body: "الله ينور عليك بتطلعلي التصميم برمجيا احسن من الي انا راسمة ف دماغي واستخدامه سهل واحترافي ", img: "https://robohash.org/alice" },
  { name: "Mo Kahtany", username: "@عميل لدي خسات", body: "الخدمة رائعة والأستاذ محمد شغوف بعمله ومبدع ويقدم شي راقي واحترافي ويقبل التعديلات برحابة صدر أنا سعيد جداً بالتعامل مع الأستاذ محمد ونتمنى تعامل مستمر ودائم ان شاء الله.", img: "https://robohash.org/bob" },
  { name: "Mo Kahtany", username: "@عميل لدي خمسات", body: "ممتاز جداً عمل أكثر من رائع وسريع ومتقن في عمله سعيد جداً بهذا التعامل الأكثر من رائع وبهذا الانجاز المميز", img: "https://robohash.org/charlie" },
];
