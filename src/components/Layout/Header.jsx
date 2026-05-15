import React from 'react';
import { FaChartLine, FaMoon, FaSun } from 'react-icons/fa';
import RoleSwitcher from '../Common/RoleSwitcher';
import ExportButton from '../Common/ExportButton';

const Header = ({ role, onRoleChange, transactions, darkMode, onDarkModeToggle }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="bg-primary-600 p-2 rounded-lg">
              <FaChartLine className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                FlowFinance
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Smart Financial Dashboard
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Dark Mode Toggle */}
            <button
              onClick={onDarkModeToggle}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>

            {/* Role Switcher */}
            <RoleSwitcher role={role} onRoleChange={onRoleChange} />

            {/* Export Button */}
            <ExportButton transactions={transactions} label="Export Data" variant="secondary" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;