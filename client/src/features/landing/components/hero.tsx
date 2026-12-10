import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { STACK } from "../content";
import { cssVars } from "../lib";
import { AvatarBot } from "./avatar-bot";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import { Waveform } from "./waveform";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="hero-pill" data-enter="" style={cssVars({ "--enter": "0ms" })}>
            <span className="dot" aria-hidden="true" />
            TEXT · VOICE · DSA
          </span>
          <h1 data-enter="" style={cssVars({ "--enter": "60ms" })}>
            <span className="line">Mock</span> <span className="line">interviews</span>{" "}
            <span className="line">
              that <span className="accent">talk</span>
            </span>{" "}
            <span className="line accent">back.</span>
          </h1>
          <p className="hero-sub" data-enter="" style={cssVars({ "--enter": "120ms" })}>
            Practise with an AI interviewer you can actually speak to, solve DSA problems in a real
            editor, and get a scored report after every session.
          </p>
          <div className="hero-actions" data-enter="" style={cssVars({ "--enter": "180ms" })}>
            <Link className="btn" href={ROUTES.signup}>
              Get started
              <ArrowRight className="arr" />
            </Link>
            <a className="btn btn-ghost" href="#features">
              See how it works
            </a>
          </div>
          <p className="hero-note" data-enter="" style={cssVars({ "--enter": "240ms" })}>
            Sign in with Google or email. Dark and light themes, five accent colours.
          </p>
        </div>

        <div className="hero-stage" data-enter="" style={cssVars({ "--enter": "140ms" })}>
          <div className="hero-card">
            <div className="hero-card-head">
              <span className="card-label">VOICE INTERVIEW · GOOGLE</span>
              <span className="status-chip">
                <span className="dot" />
                Speaking
              </span>
            </div>
            <div className="hero-bot">
              <AvatarBot state="speaking" className="bot-hero" />
            </div>
            <Waveform mode="speaking" className="hero-wave" />
            <p className="hero-quote">“How would you design a rate limiter for an API?”</p>
            <p className="hero-caption">The interviewer is speaking</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StackStrip() {
  return (
    <div className="wrap">
      <Reveal className="stack-strip">
        <span className="stack-label mono">BUILT WITH</span>
        <ul className="chips">
          {STACK.map((name) => (
            <li className="chip" key={name}>
              {name}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
