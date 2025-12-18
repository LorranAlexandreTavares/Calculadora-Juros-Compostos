export interface FormData {
    initialAmount: number;
    monthlyContribution: number;
    interestRate: number;
    interestRateType: 'mensal' | 'anual';
    period: number;
    periodType: 'meses' | 'anos';
}

export interface MonthlyData {
    month: number;
    total: number;
    totalInvested: number;
    interestEarned: number;
}

export interface CalculationSummary {
    finalAmount: number;
    totalInvested: number;
    totalInterest: number;
}

export interface CalculationResult {
    data: MonthlyData[];
    summary: CalculationSummary;
}
