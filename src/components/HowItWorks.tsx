import { Reveal } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Connect wallet",
    description:
      "Choose a supported wallet and approve access only when prompted."
  },
  {
    number: "02",
    title: "Choose a pair",
    description:
      "Select the assets you want to trade and review the quote before you continue."
  },
  {
    number: "03",
    title: "Swap",
    description:
      "Confirm the transaction in your wallet. Your assets stay in your control."
  }
];

export function HowItWorks() {
  return (
    <section
      className="section-block steps-section"
      id="how-it-works"
      aria-labelledby="steps-heading"
    >
      <div className="site-container">
        <Reveal className="section-heading">
          <p className="eyebrow">THREE STEPS. NO DETOURS.</p>
          <h2 className="section-title" id="steps-heading">
            How it works.
          </h2>
          <p className="section-description">
            A familiar flow, made clearer from the first click to the final
            confirmation.
          </p>
        </Reveal>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <Reveal
              className="step-reveal"
              delay={index * 0.08}
              key={step.number}
            >
              <article className="step-card">
                <span className="step-number">{step.number}</span>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-copy">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}