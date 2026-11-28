import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section className="cta-section" aria-labelledby="cta-heading">
      <Reveal>
        <div className="site-container">
          <div className="cta-panel">
            <div className="cta-content">
              <p className="eyebrow cta-eyebrow">YOUR NEXT TRADE, SIMPLIFIED</p>
              <h2 className="cta-title" id="cta-heading">
                Ready to swap?
              </h2>
              <p className="cta-copy">
                A quieter way to move through on-chain markets starts here.
              </p>
            </div>

            <a className="button button-cta" href="#swap">
              Launch App
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}