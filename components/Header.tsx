import React from 'react';
import MenuIcon from './icons/MenuIcon';

interface HeaderProps {
    onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="w-full mx-auto py-2.5 px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        <button 
            onClick={onMenuClick}
            className="p-2 -ml-2 rounded-md text-gray-500 hover:bg-gray-100 md:hidden"
            aria-label="Abrir menu"
        >
            <MenuIcon className="h-6 w-6" />
        </button>
        <div className="flex-1 min-w-0">
             <h1 className="text-lg sm:text-2xl font-semibold text-gray-900 truncate">
                Painel de Gerenciamento de Contratos e Produção - 2025
            </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
