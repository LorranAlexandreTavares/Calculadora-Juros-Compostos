import React from 'react';

const InstructionStep: React.FC<{ step: number; title: string; children: React.ReactNode }> = ({ step, title, children }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-cyan-600 text-white font-bold text-lg">
            {step}
        </div>
        <div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1 text-slate-400">{children}</p>
        </div>
    </div>
);

const Instructions: React.FC = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white">Como Simular seu Investimento</h2>
            <p className="text-slate-400">
                Siga estes passos simples para projetar o crescimento do seu dinheiro.
            </p>
            <div className="space-y-4">
                <InstructionStep step={1} title="Aporte Inicial">
                    Comece inserindo o valor que você já tem para investir. Se não tiver um valor inicial, pode deixar como 0.
                </InstructionStep>
                <InstructionStep step={2} title="Contribuição Mensal">
                    Informe quanto você planeja adicionar ao seu investimento a cada mês.
                </InstructionStep>
                <InstructionStep step={3} title="Rentabilidade">
                    Defina a taxa de juros esperada do seu investimento. Você pode informá-la como anual ou mensal.
                </InstructionStep>
                <InstructionStep step={4} title="Horizonte de Tempo">
                    Determine por quanto tempo seu dinheiro ficará investido, seja em meses ou anos.
                </InstructionStep>
                <InstructionStep step={5} title="Calcular e Analisar">
                    Com tudo preenchido, clique em 'Calcular' para ver a mágica dos juros compostos em ação!
                </InstructionStep>
            </div>
        </div>
    );
};

export default Instructions;
