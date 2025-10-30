import React from 'react';
import XIcon from './icons/XIcon';

interface SidebarProps {
  months: string[];
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);


const Sidebar: React.FC<SidebarProps> = ({ months, selectedMonth, setSelectedMonth, isOpen, onClose }) => {
  return (
    <>
      {/* Overlay para fechar o menu em telas pequenas */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-full bg-white shadow-xl transition-transform transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 md:h-screen md:shadow-md md:flex-shrink-0`}
        aria-label="Sidebar"
      >
        <div className="overflow-y-auto py-4 px-3 rounded h-full">
            <div className="flex items-center justify-between mb-4">
                 <h2 className="text-lg font-bold text-gray-700 px-2">Meses - 2025</h2>
                 <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-200 md:hidden" aria-label="Fechar menu">
                    <XIcon className="h-6 w-6 text-gray-600" />
                </button>
            </div>
          
            <ul className="space-y-2">
            {months.map((month) => (
                <li key={month}>
                <button
                    onClick={() => setSelectedMonth(month)}
                    className={`flex items-center p-2 text-base font-normal text-gray-900 rounded-lg w-full text-left transition duration-75 group
                    ${selectedMonth === month
                        ? 'bg-blue-100 text-blue-700'
                        : 'hover:bg-gray-100'
                    }`}
                >
                    <CalendarIcon />
                    <span className="flex-1 whitespace-nowrap">{month}</span>
                </button>
                </li>
            ))}
            </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
