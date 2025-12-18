import React, { useState } from 'react';
import { CalculationResult, FormData } from './types';
import InputForm from './components/InputForm';
import ResultsDisplay from './components/ResultsDisplay';

const App: React.FC = () => {
    const [results, setResults] = useState<CalculationResult | null>(null);

    const handleCalculate = (formData: FormData) => {
        const { initialAmount, monthlyContribution, interestRate, period } = formData;
        
        const monthlyRate = formData.interestRateType === 'anual'
            ? Math.pow(1 + interestRate / 100, 1 / 12) - 1
            : interestRate / 100;

        const totalMonths = formData.periodType === 'anos'
            ? period * 12
            : period;

        let total = initialAmount;
        const data = [];
        
        const fvPrincipal = initialAmount * Math.pow(1 + monthlyRate, totalMonths);
        const fvAnnuity = monthlyContribution * ( (Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate );
        const finalAmount = fvPrincipal + (monthlyRate > 0 ? fvAnnuity : 0);
        
        let currentTotal = initialAmount;
        let totalInvested = initialAmount;

        for (let i = 1; i <= totalMonths; i++) {
            const interestEarned = currentTotal * monthlyRate;
            currentTotal += interestEarned + monthlyContribution;
            totalInvested += monthlyContribution;
            
            data.push({
                month: i,
                total: currentTotal,
                totalInvested: totalInvested,
                interestEarned: currentTotal - totalInvested,
            });
        }

        const finalTotalInvested = initialAmount + (monthlyContribution * totalMonths);
        const finalInterestEarned = finalAmount - finalTotalInvested;

        setResults({
            data,
            summary: {
                finalAmount: finalAmount,
                totalInvested: finalTotalInvested,
                totalInterest: finalInterestEarned,
            },
        });
    };

    const handleClear = () => {
        setResults(null);
    }
    
    return (
        <div className="min-h-screen font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-red-800">
                        Simulador de Juros Compostos
                    </h1>
                </header>

                <main className="space-y-8">
                    <InputForm onCalculate={handleCalculate} onClear={handleClear} />
                    {results && <ResultsDisplay result={results} />}
                </main>
                
                <footer className="text-center mt-12 text-gray-500 text-sm">
                    <p>Os cálculos são apenas para fins de simulação.</p>
                </footer>
            </div>
        </div>
    );
};

export default App;
