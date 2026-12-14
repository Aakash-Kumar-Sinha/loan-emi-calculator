import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");

  const principal = Number(amount);
  const annualRate = Number(rate);
  const years = Number(tenure);

  const errors = {
    amount:
      amount.trim() === "" || !Number.isFinite(principal) || principal <= 0
        ? "Please enter a valid loan amount."
        : "",
    rate:
      rate.trim() === "" ||
      !Number.isFinite(annualRate) ||
      annualRate < 0 ||
      annualRate > 100
        ? "Interest rate must be between 0% and 100%."
        : "",
    tenure:
      tenure.trim() === "" ||
      !Number.isInteger(years) ||
      years < 1 ||
      years > 30
        ? "Tenure must be between 1 and 30 years."
        : "",
  };

  const isValid = Object.values(errors).every((error) => !error);

  const months = years * 12;
  const monthlyRate = annualRate / 1200;

  let emi = 0;

  if (isValid) {
    emi =
      monthlyRate === 0
        ? principal / months
        : (principal *
            monthlyRate *
            Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const handleReset = () => {
    setAmount("");
    setRate("");
    setTenure("");
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">₹</div>
          <span>EMI<span className="brand-blue">Calc</span></span>
        </div>
        <span className="nav-label">LOAN CALCULATOR</span>
      </nav>

      <main className="main-container">
        <section className="intro">
          <span className="eyebrow">SMART FINANCIAL PLANNING</span>
          <h1>Loan EMI Calculator</h1>
          <p>
            Plan your finances better. Calculate your monthly
            installments and understand your loan repayment.
          </p>
        </section>

        <section className="calculator-card">
          <div className="input-section">
            <div className="section-heading">
              <div>
                <span className="step-label">STEP 01</span>
                <h2>Loan Details</h2>
              </div>
              <button className="reset-btn" onClick={handleReset}>
                ↻ Reset
              </button>
            </div>

            <div className="form-group">
              <label htmlFor="amount">Loan Amount</label>
              <div className="input-wrapper">
                <span className="input-prefix">₹</span>
                <input
                  id="amount"
                  type="number"
                  min="1"
                  placeholder="Enter loan amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              {errors.amount && <p className="error">{errors.amount}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="rate">Annual Interest Rate</label>
              <div className="input-wrapper">
                <input
                  id="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  placeholder="Enter interest rate"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
                <span className="input-suffix">%</span>
              </div>
              {errors.rate && <p className="error">{errors.rate}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="tenure">Loan Tenure</label>
              <div className="input-wrapper">
                <input
                  id="tenure"
                  type="number"
                  min="1"
                  max="30"
                  step="1"
                  placeholder="Enter tenure"
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                />
                <span className="input-suffix">Years</span>
              </div>
              {errors.tenure && <p className="error">{errors.tenure}</p>}
            </div>

            <div className="info-note">
              <span>ⓘ</span>
              Enter your loan details to calculate your EMI.
            </div>
          </div>

          <div className="result-section">
            <div className="result-heading">
              <span className="step-label">STEP 02</span>
              <h2>Your Loan Summary</h2>
              <p>Here's your estimated repayment breakdown.</p>
            </div>

            {isValid ? (
              <>
                <div className="emi-highlight">
                  <span>YOUR MONTHLY EMI</span>
                  <h3>{formatCurrency(emi)}</h3>
                  <span className="monthly-label">Per month</span>
                </div>

                <div className="result-list">
                  <div className="result-row">
                    <span>Principal Amount</span>
                    <strong>{formatCurrency(principal)}</strong>
                  </div>
                  <div className="result-row">
                    <span>Total Interest</span>
                    <strong className="interest-value">
                      {formatCurrency(totalInterest)}
                    </strong>
                  </div>
                  <div className="result-row total-row">
                    <span>Total Repayment</span>
                    <strong>{formatCurrency(totalPayment)}</strong>
                  </div>
                </div>

                <div className="payment-breakdown">
                  <div className="breakdown-label">
                    <span>Principal</span>
                    <span>Interest</span>
                  </div>
                  <div className="breakdown-bar">
                    <div
                      className="principal-bar"
                      style={{
                        width: `${(principal / totalPayment) * 100}%`,
                      }}
                    />
                    <div className="interest-bar" />
                  </div>
                  <div className="breakdown-label percentages">
                    <span>
                      {((principal / totalPayment) * 100).toFixed(1)}%
                    </span>
                    <span>
                      {((totalInterest / totalPayment) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">₹</div>
                <h3>Calculation unavailable</h3>
                <p>Please enter valid loan details to see your EMI summary.</p>
              </div>
            )}
          </div>
        </section>

        <div className="formula-note">
          <strong>How is EMI calculated?</strong>
          <p>
            EMI = P × R × (1 + R)ⁿ / ((1 + R)ⁿ − 1)
          </p>
          <span>
            P = Principal, R = Monthly interest rate, n = Number of monthly
            installments.
          </span>
        </div>
      </main>

      <footer className="footer">
        <p>© 2026 EMICalc. Built with React.</p>
        <p>For estimation purposes only.</p>
      </footer>
    </div>
  );
}

export default App;