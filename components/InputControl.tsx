import React from 'react';

interface InputControlProps {
    label: string;
    name: string;
    value: number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    currency?: string;
    percentage?: string;
    options?: { label: string; value: string }[];
    selectedOption?: string;
    onOptionChange?: (value: string) => void;
}

const InputControl: React.FC<InputControlProps> = ({
    label,
    name,
    value,
    onChange,
    currency,
    percentage,
    options,
    selectedOption,
    onOptionChange,
}) => {
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-slate-400 mb-2">
                {label}
            </label>
            <div className="flex rounded-md shadow-sm">
                {currency && (
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-slate-700 bg-slate-700 text-slate-300 sm:text-sm">
                        {currency}
                    </span>
                )}
                <input
                    type="number"
                    name={name}
                    id={name}
                    value={value}
                    onChange={onChange}
                    step="any"
                    className={`flex-1 min-w-0 block w-full px-3 py-2 bg-slate-900 border-slate-700 focus:ring-cyan-600 focus:border-cyan-600 sm:text-sm ${
                        currency ? 'rounded-none' : 'rounded-l-md'
                    } ${options ? 'rounded-none' : 'rounded-r-md'} border`}
                />
                {percentage && (
                     <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-slate-700 bg-slate-700 text-slate-300 sm:text-sm">
                        {percentage}
                    </span>
                )}
                {options && onOptionChange && selectedOption && (
                    <div className="flex">
                        {options.map(option => (
                             <button
                                type="button"
                                key={option.value}
                                onClick={() => onOptionChange(option.value)}
                                className={`px-4 py-2 border border-l-0 border-slate-700 text-sm font-medium transition-colors duration-200
                                ${option.value === selectedOption 
                                    ? 'bg-cyan-600 text-white' 
                                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}
                                ${options.indexOf(option) === options.length - 1 ? 'rounded-r-md' : ''}
                                `}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default InputControl;
