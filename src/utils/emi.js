export function validateLoan({ amount, rate, tenure, unit = 'years' }) {
  const errors = {};

  const principal = amount.trim() === '' ? NaN : Number(amount);
  if (!Number.isFinite(principal) || principal <= 0) {
    errors.amount = 'Enter a loan amount greater than 0.';
  } else if (principal > 100000000) {
    errors.amount = 'Amount cannot exceed ₹10,00,00,000.';
  }

  const annualRate = rate.trim() === '' ? NaN : Number(rate);
  if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
    errors.rate = 'Enter a rate between 0% and 100%.';
  }

  const rawTenure = tenure.trim() === '' ? NaN : Number(tenure);
  const months = unit === 'years' ? rawTenure * 12 : rawTenure;

  if (!Number.isFinite(rawTenure) || rawTenure <= 0) {
    errors.tenure = 'Enter a tenure greater than 0.';
  } else if (!Number.isInteger(months)) {
    errors.tenure =
      unit === 'years'
        ? 'Years must convert to whole months.'
        : 'Months must be a whole number.';
  } else if (months < 1 || months > 600) {
    errors.tenure =
      unit === 'years'
        ? 'Tenure must be 50 years or less.'
        : 'Tenure must be between 1 and 600 months.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: null };
  }

  return {
    errors,
    values: { principal, annualRate, months },
  };
}

export function calculateEmi(principal, annualRate, months) {
  if (annualRate === 0) {
    return {
      monthlyEmi: principal / months,
      totalInterest: 0,
      totalPayment: principal,
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  const factor = (1 + monthlyRate) ** months;
  const monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = monthlyEmi * months;

  return {
    monthlyEmi,
    totalInterest: totalPayment - principal,
    totalPayment,
  };
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatMoney(value) {
  return inrFormatter.format(value);
}
