import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import { BrandMark } from "./brand-mark";

export function LandingFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <a className="brand" href="#top" aria-label="PrepDost home">
              <BrandMark small />
            </a>
            <p>{SITE.description}</p>
          </div>
          <div className="foot-cols">
            <div className="foot-col">
              <h4>PRODUCT</h4>
              <a href="#features">Features</a>
              <a href="#voice">Voice interview</a>
              <a href="#how">How it works</a>
              <a href="#built">Under the hood</a>
            </div>
            <div className="foot-col">
              <h4>PROJECT</h4>
              <a href={SITE.githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="#faq">FAQ</a>
              <Link href={ROUTES.login}>Log in</Link>
              <a href="#top">Back to top</a>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} PrepDost. Built by Tejas.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
