import React from 'react';
import { MonthlyData } from '../types';

interface ResultsTableProps {
    data: MonthlyData[];
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
};

const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
    // Show yearly data if period is long, otherwise monthly
    const displayData = data.length > 60
        ? data.filter((item, index) => (index + 1) % 12 === 0 || index === data.length - 1)
        : data;
    const periodLabel = data.length > 60 ? 'Ano' : 'Mês';
    
    return (
        <div className="max-h-96 overflow-y-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100 sticky top-0">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{periodLabel}</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor Investido</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Juros Ganhos</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Acumulado</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {displayData.map((item) => (
                        <tr key={item.month} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{periodLabel === 'Ano' ? Math.ceil(item.month / 12) : item.month}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatCurrency(item.total - item.interestEarned)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">{formatCurrency(item.interestEarned)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-red-800">{formatCurrency(item.total)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ResultsTable;
