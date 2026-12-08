import "./styles/Work.css";
import { useI18n } from "../i18n/LanguageProvider";
import WorkImage from "./WorkImage";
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

const projectMeta: { key: ProjectKey; links?: { kind: LinkKind; href: string }[] }[] = [
  {
    key: "erp",
    links: [
      { kind: "live", href: "https://gestao-erp-crm.vercel.app" },
      { kind: "code", href: "https://github.com/victor-hdgomes/gestao-erp-crm" },
    ],
  },
  { key: "powercomm" },
  { key: "azure" },
  { key: "frotabank" },
  {
    key: "threed",
    links: [
      { kind: "live", href: "https://scrolling-animation-eight.vercel.app" },
      { kind: "code", href: "https://github.com/victor-hdgomes/scrolling-animation" },
    ],
  },
  {
    key: "talk",
    links: [
      { kind: "deck", href: "https://palestra-mug-ia.vercel.app" },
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
                        {t.work.links[link.kind]}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <WorkImage
                image="/images/placeholder.webp"
                alt={t.work.projects[project.key].name}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
