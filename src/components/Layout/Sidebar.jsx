import React from 'react';
import { 
  FaHome, 
  FaChartPie, 
  FaList, 
  FaLightbulb, 
  FaCog,
  FaCreditCard,
  FaWallet
} from 'react-icons/fa';

const Sidebar = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FaHome },
    { id: 'transactions', label: 'Transactions', icon: FaList },
    { id: 'insights', label: 'Insights', icon: FaLightbulb },
    { id: 'analytics', label: 'Analytics', icon: FaChartPie },
  ];

  const bottomItems = [
    { id: 'settings', label: 'Settings', icon: FaCog },
  ];

  return (
    <aside className="bg-white dark:bg-gray-800 w-64 min-h-screen shadow-lg fixed left-0 top-0 mt-16 hidden lg:block">
      <div className="flex flex-col h-full">
        {/* User Info */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
              <FaWallet className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">John Doe</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Premium User</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeSection === item.id
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <item.icon className="text-lg" />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Items */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <ul className="space-y-2">
            {bottomItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeSection === item.id
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <item.icon className="text-lg" />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Credit Card Info */}
          <div className="mt-4 p-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <FaCreditCard className="text-white text-sm" />
              <p className="text-white text-xs font-medium">Premium Card</p>
            </div>
            <p className="text-white text-lg font-bold">•••• 4582</p>
            <p className="text-white text-xs mt-1">Valid Thru 12/26</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;