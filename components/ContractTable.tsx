import React from 'react';
import { Contract } from '../types';
import { formatCurrency } from '../utils/formatting';

interface ContractTableProps {
  contracts: Contract[];
}

const ContractTable: React.FC<ContractTableProps> = ({ contracts }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="py-3 px-2 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
              <th scope="col" className="py-3 px-2 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
              <th scope="col" className="py-3 px-2 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Arquiteto</th>
              <th scope="col" className="py-3 px-2 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor Total</th>
              <th scope="col" className="py-3 px-2 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parcela</th>
              <th scope="col" className="py-3 px-2 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor Parcela</th>
              <th scope="col" className="py-3 px-2 sm:px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produção</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {contracts.map((contract) => (
              <tr key={contract.id} className="hover:bg-gray-50">
                <td className="px-2 sm:px-6 py-4 text-sm text-gray-500">{contract.closingDate}</td>
                <td className="px-2 sm:px-6 py-4 text-sm font-medium text-gray-900 min-w-[150px]">{contract.client}</td>
                <td className="px-2 sm:px-6 py-4 text-sm text-gray-500 min-w-[150px]">{contract.architect}</td>
                <td className="px-2 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatCurrency(contract.totalValue)}</td>
                <td className="px-2 sm:px-6 py-4 text-sm text-gray-500">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 whitespace-nowrap">
                        {contract.installment}
                    </span>
                </td>
                <td className="px-2 sm:px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">{formatCurrency(contract.installmentValue)}</td>
                <td className="px-2 sm:px-6 py-4 whitespace-nowrap text-sm text-indigo-600 font-semibold">{formatCurrency(contract.productionValue)}</td>
              </tr>
            ))}
             {contracts.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-10 text-gray-500">Nenhum contrato encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
    </div>
  );
};

export default ContractTable;