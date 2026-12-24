import { useState } from "react";
import { Sprite, type SpriteName } from "../art/sprites";
import certs from "../data/certs.json";

type Award = { art: SpriteName; title: string; org: string; date: string };

const shelves: { name: string; items: Award[] }[] = [
  {
    name: "Competitions",
    items: [
      { art: "gold", title: "Champion and Best in Logo", org: "DICT Startup Challenge XI, Provincial Elimination", date: "2026" },
      { art: "silver", title: "1st Runner-Up and Best in Logo", org: "DICT Startup Challenge XI, MIMAROPA Regional", date: "2026" },
      { art: "bronze", title: "3rd Place, Quiz Bee", org: "2025 National IT Skills Competition by iSITE", date: "Team of three" },
    ],
  },
  {
    name: "School",
    items: [
      { art: "gold", title: "Champion, Graphic Design", org: "SIT Week", date: "2025 and 2026" },
      { art: "medal", title: "UI/UX Award", org: "PARANGAL", date: "2025" },
      { art: "medal", title: "Most Creative Award", org: "PARANGAL", date: "2025" },
      { art: "bronze", title: "3rd Place, Speed Programming", org: "SIT Week", date: "2024 and 2025" },
    ],
  },
];

// the ten that matter most, newest first
const important = [
  "Certified Data Science Professional (CDSP)",
  "Ethical Hacker",
  "Data Analysis with Python",
  "Certified Data Science Associate (CDSA)",
  "Data Analytics Essentials",
  "Networking Devices and Initial Configurations",
  "Supervised Industry Learning in Programming (JAVA) NC III - OLLOPA",
  "JavaScript Essentials 1",
  "Networking Basics",
  "BCRV TechVoc Inc. Programming (Java) NC III",
].map((title) => certs.find((c) => c.title === title)!);

const day = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function Achievements() {
  const [open, setOpen] = useState(shelves[0].items[0]);

  return (
    <section id="achievements" className="achievements">
      <div className="wrap">
        <h2 className="title">Achievements</h2>
        <p className="hint">Tap a trophy.</p>
        <div className="cabinet-row">
          <div className="cabinet px-frame">
            {shelves.map((s) => (
              <div key={s.name}>
                <h3>{s.name}</h3>
                <ul className="shelf">
                  {s.items.map((item) => (
                    <li key={item.title}>
                      <button type="button" className="prize" aria-pressed={open === item} aria-controls="trophy-detail" aria-label={`${item.title}, ${item.org}`}
                        onClick={() => setOpen(item)}>
                        <Sprite name={item.art} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="detail px-frame" id="trophy-detail" aria-live="polite">
            <Sprite name={open.art} />
            <h3>{open.title}</h3>
            <p>{open.org}</p>
            <p className="when">{open.date}</p>
          </div>
        </div>

        <h2 className="subtitle">Certificates</h2>
        <ul className="certs">
          {important.map((c) => (
            <li key={c.title} className="px-frame">
              <Sprite name="paper" />
              <div>
                <h3>{c.title}</h3>
                <p>{c.by}, {day.format(new Date(c.date))}</p>
                <a className="btn small-btn" href={c.url!} target="_blank" rel="noopener noreferrer">
                  {c.url!.includes("credly.com") ? "Verify on Credly" : "View certificate"}<span className="sr-only">: {c.title}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
