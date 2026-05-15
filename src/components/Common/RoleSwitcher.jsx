import React from 'react';
import { FaUserShield, FaEye } from 'react-icons/fa';

const RoleSwitcher = ({ role, onRoleChange }) => {
  return (
    <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
      <button
        onClick={() => onRoleChange('viewer')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-all ${
          role === 'viewer'
            ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
        }`}
      >
        <FaEye size={14} />
        <span className="text-sm font-medium">Viewer</span>
      </button>
      <button
        onClick={() => onRoleChange('admin')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-all ${
          role === 'admin'
            ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
        }`}
      >
        <FaUserShield size={14} />
        <span className="text-sm font-medium">Admin</span>
      </button>
    </div>
  );
};

export default RoleSwitcher;