import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitText;
}

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

// addEventListener("refresh") used to run on every call, so each resize or
// language change stacked another listener on top of the previous ones.
let refreshHooked = false;

// Elements are recreated when the language changes, so the anim/split handles
// stored on the old nodes are unreachable. Keep a registry to revert them.
const tracked = new Set<ParaElement>();

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Tear down previous runs first, including nodes React has since replaced,
  // otherwise their ScrollTriggers keep animating spans that are detached.
  tracked.forEach((el) => {
    el.anim?.scrollTrigger?.kill();
    el.anim?.kill();
    if (document.contains(el)) el.split?.revert();
    el.anim = undefined;
    el.split = undefined;
  });
  tracked.clear();

  if (window.innerWidth < 900) return;
  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    tracked.add(para);

    para.split = new SplitText(para, {
      type: "lines,words",
      linesClass: "split-line",
    });

    para.anim = gsap.fromTo(
      para.split.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });
  titles.forEach((title: ParaElement) => {
    tracked.add(title);
    title.split = new SplitText(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });
    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });

  if (!refreshHooked) {
    refreshHooked = true;
    ScrollTrigger.addEventListener("refresh", () => setSplitText());
  }
}
