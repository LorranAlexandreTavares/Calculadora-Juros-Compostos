import React, { useState } from 'react';
import { FormData } from '../types';

interface InputFormProps {
    onCalculate: (formData: FormData) => void;
    onClear: () => void;
}

const initialFormData: FormData = {
    initialAmount: 1000,
    monthlyContribution: 500,
    interestRate: 8,
    interestRateType: 'anual',
    period: 1,
    periodType: 'anos',
};

const InputForm: React.FC<InputFormProps> = ({ onCalculate, onClear }) => {
    const [formData, setFormData] = useState<FormData>(initialFormData);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const isNumeric = ['initialAmount', 'monthlyContribution', 'interestRate', 'period'].includes(name);
        setFormData(prev => ({ ...prev, [name]: isNumeric ? parseFloat(value) || 0 : value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onCalculate(formData);
    };

    const handleClear = () => {
        setFormData(initialFormData);
        onClear();
    }

    const inputWrapperClass = "flex flex-col";
    const labelClass = "text-sm text-gray-600 mb-1";
    const inputContainerClass = "relative";
    const inputClass = "w-full p-2 border border-gray-300 rounded-md pl-12 focus:ring-2 focus:ring-red-300 focus:border-red-400";
    const adornmentClass = "absolute inset-y-0 left-0 flex items-center px-3 bg-gray-200 text-gray-600 rounded-l-md border-r border-gray-300";

    return (
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-md">
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className={inputWrapperClass}>
                        <label htmlFor="initialAmount" className={labelClass}>Valor inicial</label>
                        <div className={inputContainerClass}>
                             <span className={adornmentClass}>R$</span>
                            <input type="number" name="initialAmount" value={formData.initialAmount} onChange={handleChange} className={inputClass} step="any" />
                        </div>
                    </div>
                    <div className={inputWrapperClass}>
                        <label htmlFor="monthlyContribution" className={labelClass}>Valor mensal</label>
                        <div className={inputContainerClass}>
                             <span className={adornmentClass}>R$</span>
                            <input type="number" name="monthlyContribution" value={formData.monthlyContribution} onChange={handleChange} className={inputClass} step="any" />
                        </div>
                    </div>
                    <div className={inputWrapperClass}>
                        <label htmlFor="interestRate" className={labelClass}>Taxa de juros</label>
                        <div className="flex">
                            <div className="relative flex-grow">
                                <span className={adornmentClass}>%</span>
                                <input type="number" name="interestRate" value={formData.interestRate} onChange={handleChange} className={`${inputClass} rounded-r-none`} step="any" />
                            </div>
                            <select name="interestRateType" value={formData.interestRateType} onChange={handleChange} className="p-2 border border-l-0 border-gray-300 rounded-r-md bg-white focus:ring-2 focus:ring-red-300 focus:border-red-400">
                                <option value="anual">anual</option>
                                <option value="mensal">mensal</option>
                            </select>
                        </div>
                    </div>
                    <div className={inputWrapperClass}>
                         <label htmlFor="period" className={labelClass}>Período</label>
                        <div className="flex">
                            <input type="number" name="period" value={formData.period} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-l-md focus:ring-2 focus:ring-red-300 focus:border-red-400 rounded-r-none" />
                            <select name="periodType" value={formData.periodType} onChange={handleChange} className="p-2 border border-l-0 border-gray-300 rounded-r-md bg-white focus:ring-2 focus:ring-red-300 focus:border-red-400">
                                <option value="anos">ano(s)</option>
                                <option value="meses">mes(es)</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                     <button
                        type="submit"
                        className="bg-red-800 hover:bg-red-900 text-white font-bold py-2 px-8 rounded-md transition-colors duration-300 shadow-md"
                    >
                        Calcular
                    </button>
                    <button
                        type="button"
                        onClick={handleClear}
                        className="text-gray-600 hover:text-red-800 font-medium transition-colors"
                    >
                        Limpar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default InputForm;
