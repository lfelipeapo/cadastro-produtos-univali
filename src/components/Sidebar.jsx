import { Link, useLocation } from 'react-router-dom';
import { List, Plus } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      path: '/listagem',
      label: 'Listagem de Itens',
      icon: List,
    },
    {
      path: '/formulario',
      label: 'Cadastrar Item',
      icon: Plus,
    },
  ];

  return (
    <aside className="w-full md:w-64 bg-white shadow-lg border-r border-gray-200 sidebar">
      <div className="p-4 md:p-6 border-b border-gray-200">
        <h1 className="text-lg md:text-xl font-bold text-gray-800">
          Sistema de Cadastro
        </h1>
        <p className="text-xs md:text-sm text-gray-600 mt-1">
          Gerenciamento de Itens
        </p>
      </div>
      
      <nav className="p-2 md:p-4">
        <ul className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto md:overflow-x-visible">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || 
              (item.path === '/listagem' && location.pathname === '/');
            
            return (
              <li key={item.path} className="flex-shrink-0">
                <Link
                  to={item.path}
                  className={`flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-3 rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={18} className="md:w-5 md:h-5" />
                  <span className="font-medium text-sm md:text-base">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

