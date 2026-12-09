interface Props {
  metric: string;
  caption: string;
  stack: string[];
}

/**
 * Stands in for a screenshot on the projects that have no public URL —
 * employer systems behind a login. Showing a real number and the real stack
 * is honest in a way a mocked-up interface would not be.
 */
const WorkFigure = ({ metric, caption, stack }: Props) => (
  <div className="work-image">
    <div className="work-figure">
      <p className="work-figure-metric">{metric}</p>
      <p className="work-figure-caption">{caption}</p>
      <ul className="work-figure-stack">
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  </div>
);

export default WorkFigure;
