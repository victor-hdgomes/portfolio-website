import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Project = {
  name: string;
  category: string;
  tools: string;
  links?: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    name: "Gestão ERP + CRM",
    category: "Own product · In production",
    tools:
      "ERP and CRM sharing one auth and one database, with collection running end to end. The ERP is the single source of financial truth, and automation reaches it only through the REST API — never the database — so business rules live in exactly one place. A payment becomes revenue only after the backend re-queries Mercado Pago and sees it approved; an HMAC signature, an idempotency key and a unique index mean a replayed webhook can never bill or message a customer twice. Next.js 16, Prisma 7, PostgreSQL, n8n on a separate VPS, 74 tests in Vitest.",
    links: [
      { label: "Live", href: "https://gestao-erp-crm.vercel.app" },
      { label: "Code", href: "https://github.com/victor-hdgomes/gestao-erp-crm" },
    ],
  },
  {
    name: "PowerComm Platform",
    category: "Enterprise SaaS · Current role",
    tools:
      "Internal communication platform used by Globo, B3, Azul, CNN, Dasa, C&A and Embraer — 600k+ employees across 28+ countries. Full-stack work with React, Next.js, TypeScript, C#/.NET on Azure.",
  },
  {
    name: "Azure Batch → Azure Functions",
    category: "Cloud · Performance",
    tools:
      "Migrated critical workloads off Azure Batch onto Azure Functions, cutting execution time by roughly 75% and removing the pool warm-up that made short jobs expensive. C#, .NET, Azure.",
  },
  {
    name: "Frotabank — fintech web, mobile & APIs",
    category: "Fintech · Full Stack",
    tools:
      "Owned the React web app, two React Native apps and the Node.js/C# services behind systems that moved BRL 8B+ in transfers in a single semester. Led the class-to-function-component migration on apps with 100k+ downloads.",
  },
  {
    name: "3D on the web",
    category: "Own work · WebGL",
    tools:
      "A three-floor house that assembles itself as the page scrolls: a paused GSAP timeline scrubbed frame by frame from the scroll offset, wrapped in gsap.context() so React StrictMode's double mount can't bake displaced values into the animation targets. React Three Fiber, three.js, GSAP.",
    links: [
      { label: "Live", href: "https://scrolling-animation-eight.vercel.app" },
      { label: "Code", href: "https://github.com/victor-hdgomes/scrolling-animation" },
    ],
  },
  {
    name: "Speaking & community",
    category: "MongoDB User Group · Campus Party",
    tools:
      "Lead the MongoDB User Group in Brasília, organising events with 200+ attendees and giving talks. Speaker at Campus Party Brasil 2025 and Campus Party Goiás 5.",
  },
];

const Work = () => {
  useGSAP(() => {
    // Horizontal distance the cards need to travel; recalculated on every
    // ScrollTrigger refresh (resize, lazy sections mounting, fonts loading).
    function getTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      return Math.max(
        0,
        rect.width * box.length - (rectLeft + parentWidth) + padding
      );
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${getTranslateX()}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: () => -getTranslateX(),
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>What it is</h4>
                <p>{project.tools}</p>
                {project.links && (
                  <div className="work-links">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="disable"
                        className="work-link"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <WorkImage image="/images/placeholder.webp" alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
