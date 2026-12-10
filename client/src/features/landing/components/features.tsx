import type { ReactNode } from "react";
import { FEATURES, type FeatureKey } from "../content";
import { ActivityDemo } from "./activity-demo";
import { ChatDemo } from "./chat-demo";
import { CodeDemo } from "./code-demo";
import { CompanyDemo } from "./company-demo";
import { Reveal } from "./reveal";

const DEMOS: Record<FeatureKey, ReactNode> = {
  chat: <ChatDemo />,
  dashboard: <ActivityDemo />,
  code: <CodeDemo />,
  company: <CompanyDemo />,
};

export function Features() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <Reveal as="header" className="section-head">
          <span className="eyebrow mono">WHAT YOU GET</span>
          <h2>One place for every kind of practice.</h2>
          <p>Chat, speak or code. Every session ends with feedback you can act on.</p>
        </Reveal>
        <div className="feature-grid">
          {FEATURES.map((feature, index) => (
            <Reveal
              as="article"
              className="card feature"
              delay={index % 2 === 1 ? 80 : undefined}
              key={feature.key}
            >
              <span className="eyebrow mono">{feature.eyebrow}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              {DEMOS[feature.key]}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
