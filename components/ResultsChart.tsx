import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MonthlyData } from '../types';

interface ResultsChartProps {
    data: MonthlyData[];
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        notation: 'compact',
        compactDisplay: 'short'
    }).format(value);
};

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const periodLabel = payload[0].payload.month % 12 === 0 ? `Ano ${payload[0].payload.month / 12}` : `Mês ${label}`;
    return (
      <div className="bg-white p-4 border border-gray-300 rounded-lg shadow-lg text-gray-800">
        <p className="label font-bold mb-2">{periodLabel}</p>
        <p style={{ color: '#333' }}>{`Valor Investido: ${formatCurrency(payload[1].value)}`}</p>
        <p style={{ color: '#9d2323' }}>{`Total em juros: ${formatCurrency(payload[0].value)}`}</p>
        <p className="font-semibold mt-1">{`Total: ${formatCurrency(payload[0].value + payload[1].value)}`}</p>
      </div>
    );
  }
  return null;
};

const ResultsChart: React.FC<ResultsChartProps> = ({ data }) => {
    
    const chartData = data.map(item => ({
        ...item,
        // We need the invested amount up to that point, which is `total - interestEarned`
        invested: item.total - item.interestEarned,
    }));

    // Show yearly data if period is long
    const displayData = data.length > 36
        ? chartData.filter((item, index) => (index + 1) % 12 === 0 || index === chartData.length - 1)
        : chartData;

    const xAxisDataKey = data.length > 36 ? "year" : "month";
    const finalData = displayData.map(d => ({...d, year: Math.ceil(d.month / 12)}));

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={finalData}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey={xAxisDataKey} stroke="#666" />
                <YAxis stroke="#666" tickFormatter={formatCurrency}/>
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(200, 200, 200, 0.2)'}} />
                <Legend />
                <Bar dataKey="interestEarned" stackId="a" fill="#9d2323" name="Total em juros" />
                <Bar dataKey="invested" stackId="a" fill="#333333" name="Valor Investido" />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default ResultsChart;
