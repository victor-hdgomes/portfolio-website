import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { useI18n } from "../i18n/LanguageProvider";

const Contact = () => {
  const { t } = useI18n();
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>{t.contact.title}</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>{t.contact.email}</h4>
            <p>
              <a href="mailto:victor.hgomes2002@gmail.com" data-cursor="disable">
                victor.hgomes2002@gmail.com
              </a>
            </p>
            <h4>{t.contact.location}</h4>
            <p>{t.contact.locationValue}</p>
          </div>
          <div className="contact-box">
            <h4>{t.contact.social}</h4>
            <a
              href="https://github.com/victor-hdgomes"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/victor-hdgomes/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              {t.contact.developedBy} <span>Victor Hugo</span>
              <br /> {t.contact.designBy}{" "}
              <a
                href="https://www.moncy.dev"
                target="_blank"
                data-cursor="disable"
              >
                Moncy Yohannan
              </a>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
