import "./styles/About.css";
import { useI18n } from "../i18n/LanguageProvider";

const About = () => {
  const { t, lang } = useI18n();

  // SplitText replaces these nodes' children with its own spans, outside
  // React's knowledge. Keying on the language makes React build fresh nodes
  // instead of trying to patch text that is no longer where it left it.
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title" key={`title-${lang}`}>
          {t.about.title}
        </h3>
        <p className="para" key={`p1-${lang}`}>
          {t.about.p1}
        </p>
        <p className="para" key={`p2-${lang}`}>
          {t.about.p2}
        </p>
        <p className="para" key={`p3-${lang}`}>
          {t.about.p3}
        </p>
      </div>
    </div>
  );
};

export default About;
