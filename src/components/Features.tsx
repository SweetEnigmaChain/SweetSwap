import {
    BadgeCheck,
    Gauge,
    KeyRound,
    Network,
    type LucideIcon
  } from "lucide-react";
  import { Reveal } from "./Reveal";
  
  const features: {
    title: string;
    description: string;
    icon: LucideIcon;
  }[] = [
    {
      title: "Non-custodial",
      description: "You keep your keys. Your assets stay under your control.",
      icon: KeyRound
    },
    {
      title: "Low slippage",
      description: "An AMM optimized for stable pairs helps limit price impact.",
      icon: Gauge
    },
    {
      title: "Multi-chain",
      description: "One interface connects you to 12 supported networks.",
      icon: Network
    },
    {
      title: "Audited",
      description:
        "Contracts are independently reviewed and verified on-chain.",
      icon: BadgeCheck
    }
  ];
  
  export function Features() {
    return (
      <section
        className="section-block features-section"
        id="pools"
        aria-labelledby="features-heading"
      >
        <div className="site-container">
          <Reveal className="section-heading section-heading-left">
            <p className="eyebrow">BUILT WITH INTENTION</p>
            <h2 className="section-title" id="features-heading">
              Everything you need.
              <br />
              Nothing you don’t.
            </h2>
            <p className="section-description">
              The essential tools for on-chain trading, without the interface
              noise.
            </p>
          </Reveal>
  
          <div className="feature-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
  
              return (
                <Reveal
                  className="feature-reveal"
                  delay={index * 0.07}
                  key={feature.title}
                >
                  <article className="feature-card">
                    <span className="feature-icon" aria-hidden="true">
                      <Icon size={21} strokeWidth={1.7} />
                    </span>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-copy">{feature.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    );
  }