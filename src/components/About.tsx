import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Full-Stack Software Engineer with 5+ years building web and mobile
          products that handle money and scale. At PowerComm I work on an
          internal communication platform used by Globo, B3, Azul, CNN, Dasa,
          C&amp;A and Embraer, reaching 600k+ employees across 28+ countries.
          Before that, at the fintech Frotabank, I owned the React web app, two
          React Native apps and the Node.js/C# services behind systems that
          moved BRL 8B+ in a single semester.
        </p>
        <p className="para">
          I work across the whole stack because the interesting problems sit at
          the seams — an API contract, a payment that must never be counted
          twice, a workload that takes too long. Microsoft certified (AZ-900,
          DP-900), postgraduate in Software Engineering and in Cross-Platform
          Mobile Development, and a speaker at Campus Party Brasil 2025.
        </p>
      </div>
    </div>
  );
};

export default About;
