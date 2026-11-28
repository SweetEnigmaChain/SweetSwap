import { useState } from "react";
import { ArrowDownUp, ArrowRight, ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

const tokenOptions = ["ETH", "USDC", "WBTC"] as const;

type Token = (typeof tokenOptions)[number];

const DEMO_USD_PRICES: Record<Token, number> = {
  ETH: 2431.58,
  USDC: 1,
  WBTC: 67420
};

const TOKEN_PRECISION: Record<Token, number> = {
  ETH: 8,
  USDC: 2,
  WBTC: 8
};

function calculateOutput(amount: string, from: Token, to: Token): string {
  const normalizedAmount = amount.trim().replace(",", ".");

  if (!normalizedAmount || !/^\d*\.?\d*$/.test(normalizedAmount)) {
    return "—";
  }

  const numericAmount = Number(normalizedAmount);

  if (!Number.isFinite(numericAmount) || numericAmount < 0) {
    return "—";
  }

  const result =
    (numericAmount * DEMO_USD_PRICES[from]) / DEMO_USD_PRICES[to];

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: TOKEN_PRECISION[to]
  }).format(result);
}

type TokenSelectorProps = {
  id: string;
  label: string;
  value: Token;
  onChange: (value: Token) => void;
};

function TokenSelector({
  id,
  label,
  value,
  onChange
}: TokenSelectorProps) {
  return (
    <div className="token-select-wrap">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>

      <select
        className="token-select"
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value as Token)}
      >
        {tokenOptions.map((token) => (
          <option value={token} key={token}>
            {token}
          </option>
        ))}
      </select>

      <ChevronDown
        className="token-select-icon"
        size={15}
        aria-hidden="true"
      />
    </div>
  );
}

export function SwapWidget() {
  const [payToken, setPayToken] = useState<Token>("ETH");
  const [receiveToken, setReceiveToken] = useState<Token>("USDC");
  const [payAmount, setPayAmount] = useState("1.00");
  const [notice, setNotice] = useState<string | null>(null);

  const sampleOutput = calculateOutput(payAmount, payToken, receiveToken);

  function reversePair() {
    setPayToken(receiveToken);
    setReceiveToken(payToken);
    setNotice(null);
  }

  return (
    <section
      className="section-block swap-section"
      id="swap"
      aria-labelledby="swap-heading"
    >
      <div className="site-container">
        <Reveal className="section-heading">
          <p className="eyebrow">A CLEARER WAY TO TRADE</p>
          <h2 className="section-title" id="swap-heading">
            One focused swap flow.
          </h2>
          <p className="section-description">
            See the essentials, review your pair, and keep control of every step.
          </p>
        </Reveal>

        <Reveal className="swap-card-reveal">
          <div className="swap-card">
            <div className="swap-card-header">
              <div>
                <p className="eyebrow">SWAP PREVIEW</p>
                <h3 className="swap-card-title">Exchange tokens</h3>
              </div>
              <span className="network-chip">12 chains</span>
            </div>

            <div className="swap-pair">
              <div className="swap-row">
                <div className="swap-row-header">
                  <label className="swap-row-label" htmlFor="pay-amount">
                    You pay
                  </label>
                  <span className="swap-balance">Balance —</span>
                </div>

                <div className="swap-entry">
                  <input
                    className="amount-input"
                    id="pay-amount"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    aria-label={`Amount to pay in ${payToken}`}
                    value={payAmount}
                    onChange={(event) => {
                      setPayAmount(event.target.value);
                      setNotice(null);
                    }}
                  />

                  <TokenSelector
                    id="pay-token"
                    label="Token you pay"
                    value={payToken}
                    onChange={(value) => {
                      setPayToken(value);
                      setNotice(null);
                    }}
                  />
                </div>
              </div>

              <button
                className="pair-switch"
                type="button"
                onClick={reversePair}
                aria-label="Reverse token pair"
                title="Reverse token pair"
              >
                <ArrowDownUp size={16} aria-hidden="true" />
              </button>

              <div className="swap-row">
                <div className="swap-row-header">
                  <label className="swap-row-label" htmlFor="receive-amount">
                    You receive
                  </label>
                  <span className="swap-balance">Indicative amount</span>
                </div>

                <div className="swap-entry">
                  <input
                    className="amount-input receive-input"
                    id="receive-amount"
                    type="text"
                    aria-label={`Sample amount to receive in ${receiveToken}`}
                    value={sampleOutput}
                    readOnly
                  />

                  <TokenSelector
                    id="receive-token"
                    label="Token you receive"
                    value={receiveToken}
                    onChange={(value) => {
                      setReceiveToken(value);
                      setNotice(null);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="quote-line">
              <span>Illustrative values · not live</span>
              <span>
                {payToken} <span aria-hidden="true">→</span> {receiveToken}
              </span>
            </div>

            <button
              className="button button-primary swap-submit"
              type="button"
              onClick={() =>
                setNotice("Preview only — connect a wallet to trade.")
              }
              aria-describedby="swap-preview-note"
            >
              Swap
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            <p
              className="preview-note"
              id="swap-preview-note"
              role="status"
              aria-live="polite"
            >
              {notice ?? "Preview — connect wallet to trade."}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}