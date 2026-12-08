import "./styles/Career.css";
import { useI18n } from "../i18n/LanguageProvider";

const Career = () => {
  const { t } = useI18n();

  const careerItems = [
    {
      key: "codecrafters" as const,
      company: "Code Crafters Company",
      year: "2021",
    },
    { key: "frotabank" as const, company: "Frotabank", year: "2023" },
    { key: "powercomm" as const, company: "PowerComm", year: t.career.now },
  ];

  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          {t.career.title1} <span>&</span>
          <br /> {t.career.title2}
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {careerItems.map((item) => (
            <div className="career-info-box" key={item.company}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{t.career.items[item.key].role}</h4>
                  <h5>{item.company}</h5>
                </div>
                <h3>{item.year}</h3>
              </div>
              <p>{t.career.items[item.key].desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
