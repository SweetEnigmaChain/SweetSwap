import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

export type Theme = "dark" | "light";

type NavbarProps = {
  theme: Theme;
  walletConnected: boolean;
  onThemeChange: () => void;
  onWalletToggle: () => void;
};

const navItems = [
  { label: "Swap", href: "#swap" },
  { label: "Pools", href: "#pools" },
  { label: "Docs", href: "#how-it-works" },
  { label: "Analytics", href: "#stats" }
];

export function Navbar({
  theme,
  walletConnected,
  onThemeChange,
  onWalletToggle
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="site-container nav-inner">
        <a
          className="brand"
          href="#top"
          aria-label="SWEET SWAP home"
          onClick={closeMenu}
        >
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-name">SWEET SWAP</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a className="nav-link" href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={onThemeChange}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            aria-pressed={theme === "light"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          <button
            className="button button-primary wallet-button"
            type="button"
            onClick={onWalletToggle}
            aria-pressed={walletConnected}
            aria-label={
              walletConnected
                ? "Disconnect demo wallet"
                : "Connect wallet demo"
            }
          >
            <span
              className={`wallet-status-dot${walletConnected ? " is-active" : ""}`}
              aria-hidden="true"
            />
            {walletConnected ? "Demo connected" : "Connect Wallet"}
          </button>

          <button
            className="icon-button menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? (
              <X size={19} aria-hidden="true" />
            ) : (
              <Menu size={19} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="mobile-menu"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <a
              className="mobile-nav-link"
              href={item.href}
              key={item.label}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}