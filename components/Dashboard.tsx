import React, { useState, useMemo } from 'react';
import { Contract } from '../types';
import ContractTable from './ContractTable';
import ContractCardGrid from './ContractCardGrid';
import { formatCurrency } from '../utils/formatting';
import SearchIcon from './icons/SearchIcon';
import TableIcon from './icons/TableIcon';
import CardIcon from './icons/CardIcon';

interface DashboardProps {
  contracts: Contract[];
  month: string;
}

type ViewMode = 'table' | 'card';

const Dashboard: React.FC<DashboardProps> = ({ contracts, month }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [installmentFilter, setInstallmentFilter] = useState('all');
  const [viewMode, setViewMode] = useState<ViewMode>('table');

  const installmentOptions = useMemo(() => {
    const installments = new Set(contracts.map(c => c.installment));
    return ['all', ...Array.from(installments).sort()];
  }, [contracts]);
  
  const filteredContracts = useMemo(() => {
    return contracts.filter(contract => {
      const searchTermLower = searchTerm.toLowerCase();
      const matchesSearch = contract.client.toLowerCase().includes(searchTermLower) || 
                            contract.architect.toLowerCase().includes(searchTermLower);
      const matchesInstallment = installmentFilter === 'all' || contract.installment === installmentFilter;
      return matchesSearch && matchesInstallment;
    });
  }, [contracts, searchTerm, installmentFilter]);

  const totals = useMemo(() => {
    return filteredContracts.reduce((acc, contract) => {
        acc.installmentValue += contract.installmentValue;
        acc.productionValue += contract.productionValue;
        return acc;
    }, { installmentValue: 0, productionValue: 0 });
  }, [filteredContracts]);

  return (
    <div className="p-2 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
      <div className="bg-white p-3 sm:p-4 rounded-lg shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <div className="relative w-full sm:flex-1 sm:min-w-[250px]">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <SearchIcon className="h-5 w-5 text-gray-400" />
              </span>
              <input
                  type="text"
                  placeholder="Buscar por cliente ou arquiteto..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
          </div>
          <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-4 w-full sm:w-auto">
              <select
                  value={installmentFilter}
                  onChange={(e) => setInstallmentFilter(e.target.value)}
                  className="block w-full flex-1 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                  <option value="all">Todas as Parcelas</option>
                  {installmentOptions.slice(1).map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <div className="flex items-center bg-gray-200 rounded-md p-1 flex-shrink-0">
                <button onClick={() => setViewMode('table')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'table' ? 'bg-white shadow' : 'text-gray-500 hover:bg-gray-300'}`}>
                    <TableIcon className="h-5 w-5" />
                </button>
                <button onClick={() => setViewMode('card')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'card' ? 'bg-white shadow' : 'text-gray-500 hover:bg-gray-300'}`}>
                    <CardIcon className="h-5 w-5" />
                </button>
              </div>
          </div>
      </div>
      
      <div>
        {viewMode === 'table' ? (
          <ContractTable contracts={filteredContracts} />
        ) : (
          <ContractCardGrid contracts={filteredContracts} />
        )}
      </div>

      <div className="bg-white p-3 sm:p-4 rounded-lg shadow md:sticky bottom-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Geral de {month} (Filtrado)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-md">
                <p className="text-sm text-green-700">Total Valor Parcela</p>
                <p className="text-lg sm:text-2xl font-bold text-green-800">{formatCurrency(totals.installmentValue)}</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-md">
                <p className="text-sm text-indigo-700">Total Produção</p>
                <p className="text-lg sm:text-2xl font-bold text-indigo-800">{formatCurrency(totals.productionValue)}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;