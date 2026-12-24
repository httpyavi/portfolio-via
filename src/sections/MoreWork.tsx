import { Shot } from "../components/Shot";
import { Card, CardLinks } from "../components/Card";
import { projects } from "../data/projects";

const order = ["Threadbound", "PULSO", "SIT Website", "VISION", "Visual designs", "GotCHEW", "ASCEND", "HOPPER", "ZENZONE", "Divine Eats"];
const works = order.map((n) => projects.find((p) => p.name === n)!);

export function MoreWork() {
  return (
    <section id="more" className="more" aria-labelledby="more-title">
      <div className="wrap">
        <p><a className="btn ghost small-btn" href="./#work">Back to the portfolio</a></p>
        <h1 id="more-title" className="title">Other Works</h1>
        <div className="deck">
          {works.map((p) => (
            <Card
              key={p.name}
              name={p.name}
              kind={p.kind}
              short={p.short}
              art={<Shot src={p.image} alt={`${p.name} preview`} w={p.w} h={p.h} className="frame" />}
              back={
                <>
                  <h5>{p.role ? "My contribution" : "About this project"}</h5>
                  <p>{p.role ?? p.about}</p>
                  {p.tools && <p>Made with {p.tools}.</p>}
                  {p.gallery && (
                    <div className="card-gallery">
                      {p.gallery.map(([src, alt, w, h]) => <Shot key={src} src={src} alt={alt} w={w} h={h} />)}
                    </div>
                  )}
                  <CardLinks name={p.name} links={p.links.map(([label, href]) => [label.includes("prototype") ? "View prototype" : label, href])} />
                  {p.gallery && <p className="card-note">Tap a picture to see it large.</p>}
                </>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
