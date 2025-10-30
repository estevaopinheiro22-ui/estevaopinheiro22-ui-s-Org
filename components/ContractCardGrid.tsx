import React from 'react';
import { Contract } from '../types';
import { formatCurrency } from '../utils/formatting';

interface ContractCardGridProps {
  contracts: Contract[];
}

const ContractCard: React.FC<{ contract: Contract }> = ({ contract }) => {
    return (
        <div className="bg-white rounded-lg shadow p-3 sm:p-5 border-l-4 border-blue-500">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-lg font-bold text-gray-800 leading-tight">{contract.client}</p>
                    <p className="text-sm text-gray-500">Arquiteto: {contract.architect}</p>
                </div>
                <span className="ml-2 px-3 py-1 text-xs sm:text-sm leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 whitespace-nowrap">
                    {contract.installment}
                </span>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                    <p className="text-gray-400">Valor Parcela</p>
                    <p className="font-semibold text-green-600">{formatCurrency(contract.installmentValue)}</p>
                </div>
                <div>
                    <p className="text-gray-400">Produção</p>
                    <p className="font-semibold text-indigo-600">{formatCurrency(contract.productionValue)}</p>
                </div>
                <div>
                    <p className="text-gray-400">Valor Total</p>
                    <p className="font-semibold text-gray-600">{formatCurrency(contract.totalValue)}</p>
                </div>
            </div>
            <p className="text-xs text-gray-400 mt-4">Data de Fechamento: {contract.closingDate}</p>
        </div>
    );
}

const ContractCardGrid: React.FC<ContractCardGridProps> = ({ contracts }) => {
  if (contracts.length === 0) {
    return <div className="text-center py-10 text-gray-500 bg-white rounded-lg shadow">Nenhum contrato encontrado.</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
      {contracts.map((contract) => (
        <ContractCard key={contract.id} contract={contract} />
      ))}
    </div>
  );
};

export default ContractCardGrid;