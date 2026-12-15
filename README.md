# Loan EMI Calculator

A lightweight React component for calculating monthly loan installments (EMI), total interest, and total payable amount in Indian Rupees (`₹`).

## What it does

- **Inputs:** Loan amount (`₹`), annual interest rate (`%`), and loan tenure with a `Years` / `Months` toggle.
- **Validation:** Checks that the amount is greater than `0` (up to `₹10,00,00,000`), the interest rate is between `0%` and `100%`, and the tenure maps to `1–600` whole months. Invalid inputs show inline error messages and clear the output to `—`.
- **Outputs:** Displays **Monthly EMI**, **Total interest**, and **Total payment**, formatted in `en-IN` currency (`₹`).

## How it works

1. `validateLoan` in `src/utils/emi.js` parses and validates the three inputs and converts years into months (`years * 12`).
2. `calculateEmi` computes the monthly installment:
   - For `0%` interest: `EMI = principal / months`
   - Otherwise: `EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]`, where `r = annualRate / 12 / 100` and `n = months`.
3. `EmiCalculator` (`src/components/EmiCalculator.jsx`) keeps the form state in React and updates the summary as you type.

## Where it can be used

- Banking, NBFC, or fintech loan pages (personal, bike, or education loans)
- E-commerce product or checkout pages showing monthly EMI estimates
- Personal finance tools and budgeting dashboards

## Running locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Using the component

```jsx
import { EmiCalculator } from './src/index.js';

export function App() {
  return (
    <EmiCalculator
      initialAmount="10000"
      initialRate="8.5"
      initialTenure="2"
      initialUnit="years"
    />
  );
}
```
