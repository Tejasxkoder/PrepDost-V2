import { SITE } from "@/config/site";
import { FAQ } from "../content";
import { FaqItem } from "./faq-item";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";

export function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <Reveal className="faq-copy">
          <span className="eyebrow mono">FAQ</span>
          <h2 id="faq-title">Good to know before you start.</h2>
          <p>Short answers to the things people ask before their first mock.</p>
          <a className="text-link" href={SITE.githubUrl} target="_blank" rel="noreferrer">
            Ask on GitHub <ArrowRight size={13} strokeWidth={2.4} />
          </a>
        </Reveal>
        <Reveal className="faq-list" delay={80}>
          {FAQ.map((item) => (
            <FaqItem key={item.q} question={item.q} answer={item.a} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
