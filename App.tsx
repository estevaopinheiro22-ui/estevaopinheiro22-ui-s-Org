import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import { contractsData, months } from './data/contracts';

function App() {
  const [selectedMonth, setSelectedMonth] = useState<string>(months[0]);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const handleMonthSelect = (month: string) => {
    setSelectedMonth(month);
    setSidebarOpen(false); // Fecha a sidebar ao selecionar, melhorando a experiência mobile
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onMenuClick={() => setSidebarOpen(!isSidebarOpen)} />
      <div className="flex">
        <Sidebar
          months={months}
          selectedMonth={selectedMonth}
          setSelectedMonth={handleMonthSelect}
          isOpen={isSidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="flex-1">
          <Dashboard
            key={selectedMonth} // Re-monta o dashboard para resetar filtros ao trocar de mês
            contracts={contractsData[selectedMonth] || []}
            month={selectedMonth}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
