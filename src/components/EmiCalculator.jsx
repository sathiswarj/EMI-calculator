import { useState } from 'react';
import { calculateEmi, formatMoney, validateLoan } from '../utils/emi.js';
import './EmiCalculator.css';

const DEFAULTS = {
  amount: '10000',
  rate: '8.5',
  tenure: '2',
  unit: 'years',
};

export function EmiCalculator({
  initialAmount = DEFAULTS.amount,
  initialRate = DEFAULTS.rate,
  initialTenure = DEFAULTS.tenure,
  initialUnit = DEFAULTS.unit,
}) {
  const [amount, setAmount] = useState(String(initialAmount));
  const [rate, setRate] = useState(String(initialRate));
  const [tenure, setTenure] = useState(String(initialTenure));
  const [unit, setUnit] = useState(initialUnit === 'months' ? 'months' : 'years');

  const { errors, values } = validateLoan({ amount, rate, tenure, unit });
  const summary = values
    ? calculateEmi(values.principal, values.annualRate, values.months)
    : null;

  function handleReset() {
    setAmount(String(initialAmount));
    setRate(String(initialRate));
    setTenure(String(initialTenure));
    setUnit(initialUnit === 'months' ? 'months' : 'years');
  }

  return (
    <div className="emi-card">
      <div className="emi-top">
        <h1 className="emi-heading">Loan EMI Calculator</h1>
        <button type="button" className="emi-reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      <form className="emi-fields" noValidate onSubmit={(e) => e.preventDefault()}>
        <div className="emi-group">
          <label className="emi-label" htmlFor="loan-amount">
            Loan amount
          </label>
          <div className={`emi-control${errors.amount ? ' has-error' : ''}`}>
            <span className="emi-unit-tag">₹</span>
            <input
              id="loan-amount"
              type="number"
              inputMode="decimal"
              min="1"
              step="any"
              placeholder="10000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-invalid={Boolean(errors.amount)}
            />
          </div>
          {errors.amount && <p className="emi-error">{errors.amount}</p>}
        </div>

        <div className="emi-group">
          <label className="emi-label" htmlFor="interest-rate">
            Annual interest rate
          </label>
          <div className={`emi-control${errors.rate ? ' has-error' : ''}`}>
            <input
              id="interest-rate"
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="0.05"
              placeholder="8.5"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              aria-invalid={Boolean(errors.rate)}
            />
            <span className="emi-unit-tag right">%</span>
          </div>
          {errors.rate && <p className="emi-error">{errors.rate}</p>}
        </div>

        <div className="emi-group">
          <div className="emi-label-line">
            <label className="emi-label" htmlFor="loan-tenure">
              Tenure
            </label>
            {values && (
              <span className="emi-months-note">{values.months} months</span>
            )}
          </div>
          <div className={`emi-control${errors.tenure ? ' has-error' : ''}`}>
            <input
              id="loan-tenure"
              type="number"
              inputMode="decimal"
              min="1"
              step={unit === 'years' ? '0.5' : '1'}
              placeholder={unit === 'years' ? '2' : '24'}
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              aria-invalid={Boolean(errors.tenure)}
            />
            <div className="emi-switch" role="group" aria-label="Tenure unit">
              <button
                type="button"
                className={unit === 'years' ? 'active' : ''}
                onClick={() => setUnit('years')}
              >
                Years
              </button>
              <button
                type="button"
                className={unit === 'months' ? 'active' : ''}
                onClick={() => setUnit('months')}
              >
                Months
              </button>
            </div>
          </div>
          {errors.tenure && <p className="emi-error">{errors.tenure}</p>}
        </div>
      </form>

      <div className="emi-summary">
        <div className="emi-monthly">
          <span>Monthly EMI</span>
          <strong>{summary ? formatMoney(summary.monthlyEmi) : '—'}</strong>
        </div>

        <div className="emi-breakdown-rows">
          <div className="emi-row">
            <span>Total interest</span>
            <span>{summary ? formatMoney(summary.totalInterest) : '—'}</span>
          </div>
          <div className="emi-row">
            <span>Total payment</span>
            <span>{summary ? formatMoney(summary.totalPayment) : '—'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmiCalculator;
