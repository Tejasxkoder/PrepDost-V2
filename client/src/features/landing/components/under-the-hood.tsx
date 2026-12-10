import { UNDER_THE_HOOD } from "../content";
import { UnderHoodIcon } from "./icons";
import { Reveal } from "./reveal";

export function UnderTheHood() {
  return (
    <section className="section" id="built" aria-labelledby="built-title">
      <div className="wrap">
        <Reveal as="header" className="section-head">
          <span className="eyebrow mono">UNDER THE HOOD</span>
          <h2 id="built-title">Built like a real product, not a demo.</h2>
          <p>Secure sessions, tested code and a deploy pipeline.</p>
        </Reveal>
        <div className="under-grid">
          {UNDER_THE_HOOD.map((item, index) => (
            <Reveal as="article" className="under-card" delay={index * 60} key={item.title}>
              <div className="u-ic">
                <UnderHoodIcon name={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
