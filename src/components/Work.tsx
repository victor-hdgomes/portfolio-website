import "./styles/Work.css";
import { useI18n } from "../i18n/LanguageProvider";
import WorkImage from "./WorkImage";
import WorkFigure from "./WorkFigure";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ProjectKey =
  | "erp"
  | "powercomm"
  | "azure"
  | "frotabank"
  | "threed"
  | "talk";

type LinkKind = "live" | "code" | "deck";
type FigureKey = "powercomm" | "azure" | "frotabank";

type ProjectMeta = {
  key: ProjectKey;
  stack: string[];
  /** A real screenshot, for the projects that are reachable without a login. */
  image?: string;
  /** The others are employer systems; they get their number, not a mock-up. */
  figure?: FigureKey;
  links?: { kind: LinkKind; href: string }[];
};

const projectMeta: ProjectMeta[] = [
  {
    key: "erp",
    stack: ["React", "Node.js", "PostgreSQL", "n8n"],
    image: "/images/work-erp.jpg",
    links: [
      { kind: "live", href: "https://erp.vhtecnologia.tech" },
      { kind: "code", href: "https://github.com/victor-hdgomes/gestao-erp-crm" },
    ],
  },
  {
    key: "powercomm",
    stack: ["React", "React Native", ".NET", "Azure"],
    figure: "powercomm",
  },
  {
    key: "azure",
    stack: ["Azure Functions", "C#", ".NET"],
    figure: "azure",
  },
  {
    key: "frotabank",
    stack: ["React", "React Native", "Node.js", "C#"],
    figure: "frotabank",
  },
  {
    key: "threed",
    stack: ["Three.js", "GSAP", "TypeScript"],
    image: "/images/work-3d.jpg",
    links: [
      { kind: "live", href: "https://3d.vhtecnologia.tech" },
      { kind: "code", href: "https://github.com/victor-hdgomes/scrolling-animation" },
    ],
  },
  {
    key: "talk",
    stack: ["Vanilla JS", "CSS", "MongoDB"],
    image: "/images/work-mug.jpg",
    links: [
      { kind: "deck", href: "https://mug.vhtecnologia.tech" },
      { kind: "code", href: "https://github.com/victor-hdgomes/palestra-mug-ia" },
    ],
  },
];

const Work = () => {
  const { t } = useI18n();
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

    // Only wide viewports get the pinned horizontal scroll. Below 900px the
    // cards stack in CSS, and pinning there would trap the page: the section
    // holds the scroll while the cards slide off the side of a narrow screen.
    // matchMedia builds the timeline on entry and reverts it on exit, so a
    // rotation or a resize across the breakpoint cleans up after itself.
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px)", () => {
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
    });

    return () => mm.revert();
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          {t.work.title1} <span>{t.work.title2}</span>
        </h2>
        <div className="work-flex">
          {projectMeta.map((project, index) => (
            <div className="work-box" key={project.key}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{t.work.projects[project.key].name}</h4>
                    <p>{t.work.projects[project.key].category}</p>
                  </div>
                </div>
                <h4>{t.work.label}</h4>
                <p>{t.work.projects[project.key].desc}</p>
                <ul className="work-stack" aria-label={t.work.stackLabel}>
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {project.links && (
                  <div className="work-ctas">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="disable"
                        className="work-cta"
                      >
                        {t.work.links[link.kind]}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              {project.image ? (
                <WorkImage
                  image={project.image}
                  alt={t.work.projects[project.key].name}
                />
              ) : (
                <WorkFigure
                  metric={t.work.figures[project.figure!].metric}
                  caption={t.work.figures[project.figure!].caption}
                  stack={project.stack}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
