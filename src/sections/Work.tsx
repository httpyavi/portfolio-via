import { Shot } from "../components/Shot";
import { Card, CardLinks } from "../components/Card";

const phones = (items: [string, string][]) => (
  <div className="phones">
    {items.map(([src, alt]) => <Shot key={src} src={src} alt={alt} w={440} h={956} className="phone" />)}
  </div>
);

export function Work() {
  return (
    <section className="selected" aria-labelledby="selected-title">
      <div className="wrap">
        <div className="title-row">
          <h2 id="selected-title" className="title">Selected Work</h2>
          <a className="btn" href="./works.html">See other works</a>
        </div>
        <div className="deck featured">
          <Card
            name="SAKAY"
            title={<img className="logo-sakay" src="./img/sakay-logo.svg" alt="SAKAY" width="2471" height="584" />}
            className="card-sakay"
            kind="Mobile and web"
            short="A tricycle booking platform for Calapan City."
            art={phones([
              ["sakay-start", "SAKAY start screen with a tricycle illustration and a Tagalog or English switch"],
              ["sakay-home", "SAKAY home map of Calapan City with trip shortcuts"],
              ["sakay-ride", "SAKAY ride screen with driver details, arrival time and fare"],
            ])}
            back={
              <>
                <h5>My contribution</h5>
                <p>UI design and front-end development.</p>
                <ul>
                  <li>Designed 50+ screens in Figma for the development team to build from.</li>
                  <li>Created the logo, app icon, color palette and an original mascot.</li>
                </ul>
                <p className="card-note">No public link yet.</p>
              </>
            }
          />
          <Card
            name="CineFiles"
            className="card-cine"
            title={<><img className="logo-cine" src="./img/cinefiles-logo.svg" alt="" width="220" height="172" />CineFiles</>}
            kind="Android app, student project"
            short="A movie-discovery and watchlist app that starts with your mood."
            art={phones([
              ["cine-home", "CineFiles home screen with trending films"],
              ["cine-mood", "CineFiles mood picker"],
              ["cine-swipe", "CineFiles swipe deck"],
            ])}
            back={
              <>
                <h5>My contribution</h5>
                <p>I designed and built it: mood picks, a swipe deck, a collection and a diary for the films you watch.</p>
                <CardLinks name="CineFiles" links={[["View the repository", "https://github.com/httpyavi/cinefiles"]]} />
                <p className="card-note">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
              </>
            }
          />
          <Card
            name="Tallify"
            title={<img className="logo-tallify" src="./img/tallify-logo.svg" alt="Tallify" width="1657" height="636" />}
            className="card-tallify"
            kind="Web app, team project"
            short="Judging and scoring for pageants and quiz bees at Divine Word College of Calapan."
            art={<Shot src="tallify-judge" alt="Tallify judge score sheet with a running summary" w={1200} h={785} className="window" />}
            back={
              <>
                <h5>My contribution</h5>
                <ul>
                  <li>The visual identity and 40+ screens for organizer, judge and scorer workflows.</li>
                  <li>Mostly fixing the UI, with the experience in mind.</li>
                  <li>Some front-end components in HTML, CSS and JavaScript.</li>
                </ul>
                <CardLinks name="Tallify" links={[
                  ["View in Figma", "https://www.figma.com/design/Q1Pfn3qGmhmGIz2JJiMlrI/Tallify?node-id=0-1"],
                  ["Team repository", "https://github.com/maharid/W_TALLIFY"],
                ]} />
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
