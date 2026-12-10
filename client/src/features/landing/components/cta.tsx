import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";

export function Cta() {
  return (
    <section className="cta-section" id="cta">
      <div className="wrap">
        <Reveal className="cta-panel">
          <div className="cta-tile">
            <Image src="/logo.png" alt="" width={116} height={58} />
          </div>
          <h2>Your next interview starts here.</h2>
          <p>Create an account with Google or email and run your first mock interview today.</p>
          <div className="cta-actions">
            <Link className="btn" href={ROUTES.signup}>
              Create your account
              <ArrowRight className="arr" />
            </Link>
            <a className="btn btn-ghost" href={SITE.githubUrl} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </div>
          <p className="cta-note">
            Google or email sign in. Dark and light themes. Five accent colours.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
