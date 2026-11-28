import { useEffect, useState } from "react";
import { CTA } from "./components/CTA";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Navbar, type Theme } from "./components/Navbar";
import { Stats } from "./components/Stats";
import { SwapWidget } from "./components/SwapWidget";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }

  return window.localStorage.getItem("sweet-swap-theme") === "light"
    ? "light"
    : "dark";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [walletConnected, setWalletConnected] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("sweet-swap-theme", theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar
        theme={theme}
        walletConnected={walletConnected}
        onThemeChange={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
        onWalletToggle={() =>
          setWalletConnected((current) => !current)
        }
      />

      <main id="main-content">
        <Hero />
        <SwapWidget />
        <Features />
        <HowItWorks />
        <Stats />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}