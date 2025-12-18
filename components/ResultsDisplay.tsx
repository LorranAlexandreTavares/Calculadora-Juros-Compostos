import React from 'react';
import { CalculationResult } from '../types';
import ResultsChart from './ResultsChart';
import ResultsTable from './ResultsTable';

interface ResultsDisplayProps {
    result: CalculationResult;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
};

const SummaryCard: React.FC<{ title: string; value: string, isHighlighted?: boolean }> = ({ title, value, isHighlighted }) => {
    const baseClasses = "p-4 rounded-lg text-center shadow-md flex flex-col justify-center items-center";
    const highlightedClasses = "bg-red-800 text-white";
    const defaultClasses = "bg-white border border-gray-200";

    return (
        <div className={`${baseClasses} ${isHighlighted ? highlightedClasses : defaultClasses}`}>
            <h3 className={`text-sm font-medium ${isHighlighted ? 'text-red-100' : 'text-gray-600'}`}>{title}</h3>
            <p className={`text-2xl font-bold`}>{value}</p>
        </div>
    );
};

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
    const { summary, data } = result;

    return (
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-md space-y-8">
             <h2 className="text-2xl font-bold text-red-800">Resultado</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SummaryCard title="Valor total final" value={formatCurrency(summary.finalAmount)} isHighlighted />
                <SummaryCard title="Valor total investido" value={formatCurrency(summary.totalInvested)} />
                <SummaryCard title="Total em juros" value={formatCurrency(summary.totalInterest)} />
            </div>
            
            <div>
                 <h3 className="text-xl font-bold text-red-800 mb-4 text-center">Gráfico:</h3>
                <div className="h-80 w-full">
                    <ResultsChart data={data} />
                </div>
            </div>
            
            {data.length > 0 && (
                 <div>
                    <h3 className="text-xl font-bold text-red-800 mb-4 text-center">Tabela de Projeção:</h3>
                    <ResultsTable data={data} />
                </div>
            )}
        </div>
    );
};

export default ResultsDisplay;
