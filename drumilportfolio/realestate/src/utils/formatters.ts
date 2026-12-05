export function formatCurrencyINR(amount: number): string {
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹${cr.toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    const lac = amount / 100000;
    return `₹${lac.toFixed(2)} Lac`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumberINR(amount: number): string {
  return new Intl.NumberFormat('en-IN').format(amount);
}

export function calculateEMI(principal: number, annualInterestRate = 8.5, tenureYears = 20): {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
} {
  const monthlyRate = annualInterestRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEmi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
  };
}

export function getStatusColor(status: 'available' | 'booked' | 'reserved') {
  switch (status) {
    case 'available':
      return {
        bg: 'bg-emerald-500/15',
        border: 'border-emerald-500/50',
        text: 'text-emerald-400',
        dot: 'bg-emerald-500',
        glow: 'status-glow-available',
        label: 'Available'
      };
    case 'booked':
      return {
        bg: 'bg-rose-500/15',
        border: 'border-rose-500/50',
        text: 'text-rose-400',
        dot: 'bg-rose-500',
        glow: 'status-glow-booked',
        label: 'Booked'
      };
    case 'reserved':
      return {
        bg: 'bg-amber-500/15',
        border: 'border-amber-500/50',
        text: 'text-amber-400',
        dot: 'bg-amber-500',
        glow: 'status-glow-reserved',
        label: 'Reserved'
      };
  }
}
