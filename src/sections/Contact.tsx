import { DayNight, PixelCanvas } from "../components/PixelCanvas";
import { Smoke, Swaying, usePauseOffscreen } from "../components/Scenery";
import { Via } from "../components/Via";
import { MessageDialogue } from "../components/MessageDialogue";
import { eveningGround, eveningHills, stars } from "../art/scenery";

const socials = [
  ["LinkedIn", "https://linkedin.com/in/viacelis"],
  ["GitHub", "https://github.com/httpyavi"],
  ["Facebook", "https://facebook.com/httpsyavi"],
  ["Instagram", "https://instagram.com/_viiyaaas"],
];

export function Contact() {
  const scene = usePauseOffscreen<HTMLElement>();
  return (
    <section id="contact" ref={scene} className="contact">
      <div className="sky sky-night" aria-hidden="true" />
      <PixelCanvas w={640} h={110} draw={stars} time="day" className="contact-stars" />
      <div className="wrap">
        <h2 className="title">See you around</h2>
        <MessageDialogue />
        <ul className="socials">
          <li><a className="btn ghost small-btn" href="tel:+639276947584">Mobile No.</a></li>
          {socials.map(([name, href]) => (
            <li key={name}><a className="btn ghost small-btn" href={href} target="_blank" rel="noopener noreferrer">{name}</a></li>
          ))}
        </ul>
      </div>
      <div className="evening">
        <DayNight w={640} h={150} draw={eveningHills} speed={24} time="evening" />
        <Swaying w={640} h={150} draw={eveningGround} time="evening" />
        <Smoke x={84} y={113} />
        <Via mood="greet" className="contact-via" />
      </div>
      <footer>© 2026 Via Celis. <a className="btn ghost small-btn" href="#top">Back to the top</a></footer>
    </section>
  );
}
