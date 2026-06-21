export function calcEMI(principal, annualRate, tenureMonths) {
  const r = annualRate / 12 / 100;
  const n = tenureMonths;

  if (r === 0) {
    const emi = principal / n;
    return { emi, totalPayment: emi * n, totalInterest: 0 };
  }

  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;

  return { emi, totalPayment, totalInterest };
}

export function calcSIP(monthlyInvestment, annualRate, years) {
  const r = annualRate / 12 / 100;
  const n = years * 12;
  const totalInvested = monthlyInvestment * n;

  if (r === 0) {
    return { totalInvested, totalValue: totalInvested, wealthGain: 0 };
  }

  const totalValue = monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  const wealthGain = totalValue - totalInvested;

  return { totalInvested, totalValue, wealthGain };
}

export function calcCompoundInterest(principal, annualRate, compoundFrequency, years) {
  const n = compoundFrequency;
  const r = annualRate / 100;
  const futureValue = principal * Math.pow(1 + r / n, n * years);
  const interestEarned = futureValue - principal;

  return { futureValue, interestEarned };
}

// Formats large numbers into Indian short form (Cr / L) or plain currency
export function formatCurrency(amount) {
  if (isNaN(amount) || !isFinite(amount) || amount < 0) return '—';

  if (amount >= 10_000_000) {
    return `₹${(amount / 10_000_000).toFixed(2)} Cr`;
  }
  if (amount >= 100_000) {
    return `₹${(amount / 100_000).toFixed(2)} L`;
  }

  // Manual comma formatting for Indian system
  const rounded = Math.round(amount).toString();
  const lastThree = rounded.slice(-3);
  const rest = rounded.slice(0, -3);
  const formatted =
    rest.length > 0
      ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
      : lastThree;

  return `₹${formatted}`;
}
