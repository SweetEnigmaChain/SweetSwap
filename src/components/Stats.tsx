import { Reveal } from "./Reveal";

const stats = [
  { value: "$1.2B", label: "Total value locked" },
  { value: "$84M", label: "24h volume" },
  { value: "12", label: "Supported chains" },
  { value: "0", label: "Reported exploits" }
];

export function Stats() {
  return (
    <section
      className="stats-section"
      id="stats"
      aria-labelledby="stats-heading"
    >
      <div className="site-container">
        <Reveal className="stats-heading">
          <p className="eyebrow">THE BIG PICTURE</p>
          <h2 className="section-title" id="stats-heading">
            Clarity you can measure.
          </h2>
        </Reveal>

        <Reveal className="stats-grid-reveal">
          <div className="stats-grid" aria-label="Protocol statistics">
            {stats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}