import { STEPS } from "../content";
import { Reveal } from "./reveal";

export function Steps() {
  return (
    <section className="section" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <Reveal as="header" className="section-head">
          <span className="eyebrow mono">HOW IT WORKS</span>
          <h2 id="how-title">From setup to scored report in three steps.</h2>
        </Reveal>
        <div className="steps">
          {STEPS.map((step, index) => (
            <Reveal as="article" className="step" delay={index * 80} key={step.num}>
              <span className="num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <div className="step-line" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
