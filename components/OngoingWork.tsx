import Reveal from "./Reveal";
import ExtLink from "./ExtLink";
import { ongoing } from "@/content/ongoing";

export default function OngoingWork() {
  return (
    <section className="section" id="ongoing" aria-labelledby="ongoing-title">
      <div className="page">
        <p className="eyebrow">Current research</p>
        <Reveal>
          <h2 id="ongoing-title" className="section-title measure">
            Two projects in progress.
          </h2>
          <p className="lede measure">
            Neither is published or peer reviewed yet. The numbers are interim and come from each
            project&rsquo;s own write-up in its repository.
          </p>
        </Reveal>

        <ul className="ongoing-grid">
          {ongoing.map((p, i) => (
            <Reveal as="li" className="pub ongoing" key={p.slug} delay={i * 80}>
              <header className="pub__head">
                <span className="pub__kind">{p.status}</span>
                <span className="pub__year">Since {p.started}</span>
              </header>
              <h3 className="pub__title">{p.title}</h3>
              <p className="ongoing__summary">{p.summary}</p>
              <ul className="role__bullets ongoing__findings">
                {p.findings.map((f, j) => (
                  <li key={j}>{f}</li>
                ))}
              </ul>
              <ul className="pub__topics">
                {p.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <footer className="pub__foot">
                <ExtLink className="btn btn--small btn--quiet" href={p.repo.url}>
                  {p.repo.label}
                </ExtLink>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
