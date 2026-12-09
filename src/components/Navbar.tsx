import { useLayoutEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";
import LanguageSwitcher from "./LanguageSwitcher";
import { useI18n } from "../i18n/LanguageProvider";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const { t } = useI18n();
  // Layout effect so the smoother exists before any pinned ScrollTrigger
  // (e.g. Work's useGSAP) is created; otherwise pins use the wrong pinType.
  useLayoutEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollSmoother.refresh(true);
    });
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Victor Gomes
        </a>
        <a
          href="mailto:victor.hgomes2002@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          victor.hgomes2002@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text={t.nav.about} />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text={t.nav.work} />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text={t.nav.contact} />
            </a>
          </li>
          {/* Phones only: the floating resume label is rotated and fixed down
              there, so it sits on top of the cards. It gets a row here instead
              and is hidden from this list once there is room for it. */}
          <li className="nav-resume">
            <a
              href="https://www.linkedin.com/in/victor-hdgomes/"
              target="_blank"
              rel="noreferrer"
            >
              <HoverLinks text={t.nav.resume} />
            </a>
          </li>
        </ul>
        <LanguageSwitcher />
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
