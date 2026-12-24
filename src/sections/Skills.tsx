import { Icon, type IconName } from "../art/icons";

const groups: { title: string; use: string; icon: IconName; items: [string, IconName][] }[] = [
  {
    title: "Design", use: "For interfaces, identity and publication materials.", icon: "design",
    items: [["Figma", "frame"], ["Canva", "palette"], ["UI/UX design", "layout"], ["Branding", "star"], ["Digital illustration", "brush"]],
  },
  {
    title: "Development", use: "For turning designs into working web screens.", icon: "code",
    items: [["HTML", "html"], ["CSS", "css"], ["JavaScript", "braces"]],
  },
  {
    title: "Data", use: "For cleaning, querying and showing what it says.", icon: "data",
    items: [["SQL", "database"], ["Python", "script"], ["Excel", "grid"], ["Power BI", "bars"], ["Tableau", "scatter"]],
  },
];

export function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="wrap">
        <h2 className="title">Skills and Tools</h2>
        <div className="panel px-frame">
          {groups.map((g) => (
            <div key={g.title} className="skill-group">
              <h3><Icon name={g.icon} />{g.title}</h3>
              <p>{g.use}</p>
              <ul>
                {g.items.map(([name, icon]) => <li key={name}><Icon name={icon} />{name}</li>)}
              </ul>
            </div>
          ))}
          <p className="also">I’ve also worked with Java, C++, C#, VS Code, GitHub, networking and cybersecurity basics.</p>
        </div>
      </div>
    </section>
  );
}
