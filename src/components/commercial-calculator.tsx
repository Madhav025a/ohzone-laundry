import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  commercialAnnualSavings,
  commercialPeriodBreakdown,
  type CommercialPeriod,
} from "@/lib/interactive-tools";

const PERIOD_LABELS: Record<CommercialPeriod, string> = {
  day: "Per Day",
  week: "Per Week",
  month: "Per Month",
  year: "Per Year",
};
const TAB_LABELS: Record<CommercialPeriod, string> = {
  day: "Daily",
  week: "Weekly",
  month: "Monthly",
  year: "Yearly",
};
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const number = new Intl.NumberFormat("en-US");

export function CommercialCalculator() {
  const [pounds, setPounds] = useState("2000");
  const [period, setPeriod] = useState<CommercialPeriod>("day");
  const [result, setResult] = useState<ReturnType<typeof commercialAnnualSavings> | null>(null);
  const [inputSummary, setInputSummary] = useState<{ pounds: number; period: CommercialPeriod } | null>(null);
  const [tab, setTab] = useState<CommercialPeriod>("day");
  const [error, setError] = useState("");

  function calculate() {
    const value = Number(pounds);
    if (!Number.isFinite(value) || value <= 0) {
      setError("Enter a positive number of pounds.");
      setResult(null);
      return;
    }
    setError("");
    setResult(commercialAnnualSavings(value, period));
    setInputSummary({ pounds: value, period });
    setTab("day");
  }

  function reset() {
    setPounds("2000");
    setPeriod("day");
    setResult(null);
    setInputSummary(null);
    setError("");
    setTab("day");
  }

  const breakdown = result ? commercialPeriodBreakdown(result.annualPounds, tab) : null;

  return (
    <div className="interactive-tool commercial-calculator">
      <div className="eyebrow">SAVINGS ESTIMATOR</div>
      <h2 id="commercial-calc-heading">Commercial ozone savings calculator</h2>
      <p>
        Enter your laundry volume to compare estimated operating costs with and without ozone
        washing, using industry-benchmark rates per pound of linen.
      </p>
      <div className="tool-fields" role="group" aria-labelledby="commercial-calc-heading">
        <label className="tool-field">
          Laundry volume
          <span className="calc-input-suffix">
            <input
              type="number"
              min="1"
              inputMode="numeric"
              value={pounds}
              onChange={(event) => setPounds(event.target.value)}
              aria-label="Laundry volume in pounds"
            />
            <span aria-hidden="true">lbs</span>
          </span>
        </label>
        <label className="tool-field">
          Production period
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value as CommercialPeriod)}
            aria-label="Production period"
          >
            {(Object.keys(PERIOD_LABELS) as CommercialPeriod[]).map((key) => (
              <option key={key} value={key}>
                {PERIOD_LABELS[key]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error ? <p className="calc-error" role="alert">{error}</p> : null}
      <div className="calc-actions">
        <Button onClick={calculate}>Calculate My Savings</Button>
        <Button variant="outline" size="icon" onClick={reset} aria-label="Reset calculator" title="Reset">
          <RotateCcw size={16} />
        </Button>
      </div>

      {result && breakdown && inputSummary ? (
        <div className="calc-results">
          <div className="calc-highlight">
            <span className="calc-highlight-label">Estimated annual savings</span>
            <strong>{currency.format(result.annualSavings)}</strong>
            <span className="calc-highlight-sub">
              An estimated {result.savingsPercent.toFixed(2)}% reduction in operating costs.
            </span>
            <div className="calc-bars">
              <div className="calc-bar-row">
                <span>Annual cost without ozone</span>
                <div className="calc-bar-track">
                  <div className="calc-bar calc-bar-without" style={{ width: "100%" }} />
                </div>
                <span className="calc-bar-value">{currency.format(result.annualWithout)}</span>
              </div>
              <div className="calc-bar-row">
                <span>Annual cost with ozone</span>
                <div className="calc-bar-track">
                  <div
                    className="calc-bar calc-bar-with"
                    style={{ width: `${(result.annualWith / result.annualWithout) * 100}%` }}
                  />
                </div>
                <span className="calc-bar-value">{currency.format(result.annualWith)}</span>
              </div>
            </div>
          </div>

          <div className="calc-tabs" role="tablist" aria-label="Timeframe">
            {(Object.keys(TAB_LABELS) as CommercialPeriod[]).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={tab === key}
                className={tab === key ? "calc-tab calc-tab-active" : "calc-tab"}
                onClick={() => setTab(key)}
              >
                {TAB_LABELS[key]}
              </button>
            ))}
          </div>
          <p className="calc-note">
            Based on {number.format(inputSummary.pounds)} lbs {PERIOD_LABELS[inputSummary.period].toLowerCase()}.
          </p>
          <div className="calc-table-wrap">
            <table className="calc-table">
              <thead>
                <tr>
                  <th scope="col">Expense</th>
                  <th scope="col">Scenario A · Without ozone</th>
                  <th scope="col" className="calc-with-col">Scenario B · With ozone</th>
                </tr>
              </thead>
              <tbody>
                {breakdown.rows.map((row) => (
                  <tr key={row.key}>
                    <th scope="row">{row.label}</th>
                    <td>{currency.format(row.without)}</td>
                    <td className="calc-with-col">{currency.format(row.with)}</td>
                  </tr>
                ))}
                <tr className="calc-total-row">
                  <th scope="row">TOTAL</th>
                  <td>{currency.format(breakdown.totalWithout)}</td>
                  <td className="calc-with-col">{currency.format(breakdown.totalWith)}</td>
                </tr>
                <tr className="calc-savings-row">
                  <th scope="row">Estimated savings</th>
                  <td colSpan={2}>{currency.format(breakdown.savings)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="calc-disclaimer">
            Actual operating costs depend on a multitude of factors and can vary widely depending on
            labor rates and practices; facility condition; utility rates; equipment; and other
            location-specific factors that cannot be known without a consultation. Results are for
            illustrative purposes and do not constitute a guarantee of savings.
          </p>
        </div>
      ) : null}
    </div>
  );
}
