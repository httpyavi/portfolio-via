const timeline: [string, string, string][] = [
  ["2027", "Internship", "Starting January 2027."],
  ["2023 to now", "BS in Information Technology", "Divine Word College of Calapan. Calapan City Scholar."],
  ["2024 to 2025", "Department Secretary, School of IT", "Prepared proposals for 21 activities, two semestral reports and 20+ event reports, and designed publicity materials."],
  ["2024", "Overall Creatives", "6th MIMAROPA Regional IT Congress."],
  ["2021 to 2023", "Senior High School", "Oriental Mindoro National High School."],
  ["2017 to 2021", "Junior High School", "Oriental Mindoro National High School."],
  ["2010 to 2017", "Elementary", "Adriatico Memorial School."],
];

export function Journey() {
  return (
    <section id="journey" className="journey">
      <div className="wrap">
        <div className="paper px-frame">
          <h2 className="title">My Journey</h2>
          <ol className="timeline">
            {timeline.map(([when, title, text]) => (
              <li key={title}>
                <span className="when">{when}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
