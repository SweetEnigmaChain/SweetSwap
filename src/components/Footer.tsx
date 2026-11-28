import { AtSign, Github, MessageCircle } from "lucide-react";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterGroup = {
  title: string;
  links: FooterLink[];
};

const footerGroups: FooterGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Swap", href: "#swap" },
      { label: "Pools", href: "#pools" },
      { label: "Analytics", href: "#stats" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Security", href: "#pools" },
      { label: "Documentation", href: "#how-it-works" }
    ]
  },
  {
    title: "Community",
    links: [
      { label: "X", href: "https://x.com", external: true },
      { label: "GitHub", href: "https://github.com", external: true },
      { label: "Discord", href: "https://discord.com", external: true }
    ]
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of use", href: "#legal" },
      { label: "Privacy policy", href: "#legal" },
      { label: "Risk disclosure", href: "#legal" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-brand-column">
            <a className="brand footer-brand" href="#top" aria-label="SWEET SWAP home">
              <span className="brand-mark" aria-hidden="true">
                <span />
              </span>
              <span className="brand-name">SWEET SWAP</span>
            </a>

            <p className="footer-tagline">
              Monochrome trading.
              <br />
              On-chain by design.
            </p>

            <div className="social-links" aria-label="Social media">
              <a
                className="social-link"
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit SWEET SWAP on X"
              >
                <AtSign size={17} aria-hidden="true" />
              </a>
              <a
                className="social-link"
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit SWEET SWAP on GitHub"
              >
                <Github size={17} aria-hidden="true" />
              </a>
              <a
                className="social-link"
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Join SWEET SWAP on Discord"
              >
                <MessageCircle size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h2 className="footer-column-title">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="footer-link"
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="legal-note" id="legal">
          Digital assets involve risk. This preview is for informational
          purposes and is not financial advice.
        </p>

        <div className="footer-bottom">
          <p>© 2026 SWEET SWAP. All rights reserved.</p>
          <a className="back-to-top" href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}