import { Portrait } from "../components/Portrait";
import { Icon, type IconName } from "../art/icons";
import { resumeUrl } from "../data/resume";

const biography = [
  "I’m creative and meticulous, especially when it comes to graphics. If something looks slightly off or out of place, it bothers me until I fix it.",
  "I care about how things look, and just as much about how they feel. The best things, to me, feel effortless.",
  "Off the clock, I’m usually reading, watching something, doodling or playing games, with snacks nearby.",
];
const favorites: [IconName, string, string][] = [
  ["bloom", "Season", "Spring"],
  ["shake", "Drink", "Mango shake"],
  ["brownie", "Dessert", "Brownie"],
  ["screen", "Now watching", "High Potential"],
];
const loves: [IconName, string][] = [["book", "Reading"], ["screen", "Watching"], ["brush", "Doodling"], ["pad", "Games"], ["cookie", "Snacks"]];
const dislikes: [IconName, string][] = [["dark", "Darkness"], ["noise", "Loud noise"], ["wonky", "Mess"]];

function Slots({ mark, label, items }: { mark: IconName; label: string; items: [IconName, string][] }) {
  return (
    <div className="likes">
      <span className="mark"><Icon name={mark} /></span>
      <span className="sr-only">{label}:</span>
      <ul>
        {items.map(([icon, name]) => <li key={name}><Icon name={icon} />{name}</li>)}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="about">
      <div className="wrap">
        <h2 className="title">About me</h2>
        <div className="profile px-frame">
          <div className="profile-side">
            <Portrait swap />
            <div className="birthday">
              <Icon name="cake" />
              <p><span>Birthday</span> December 9</p>
            </div>
            <p className="profile-links">
              {resumeUrl && <a className="btn" href={resumeUrl} target="_blank" rel="noopener noreferrer">View résumé</a>}
              <a className="btn ghost" href="./about.html">Read more about me</a>
            </p>
          </div>

          <div className="profile-main">
            <div className="profile-part">
              <h3 className="scroll">Biography</h3>
              <div className="bio">
                {biography.map((text) => <p key={text}>{text}</p>)}
              </div>
            </div>
            <div className="profile-part">
              <h3 className="scroll">Favorites</h3>
              <dl className="favorites">
                {favorites.map(([icon, term, value]) => (
                  <div key={term}>
                    <Icon name={icon} />
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="profile-part profile-wide">
            <h3 className="scroll">Loves and dislikes</h3>
            <div className="likes-row">
              <Slots mark="heart" label="Loves" items={loves} />
              <Slots mark="cross" label="Dislikes" items={dislikes} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
