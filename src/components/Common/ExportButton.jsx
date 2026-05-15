import React from 'react';
import { FaDownload, FaFileCsv } from 'react-icons/fa';
import { exportToCSV } from '../../utils/exportData';

const ExportButton = ({ transactions, label = "Export", variant = "primary" }) => {
  const handleExport = () => {
    if (!transactions || transactions.length === 0) {
      alert('No data to export');
      return;
    }
    exportToCSV(transactions);
  };

  const buttonClasses = variant === "primary" 
    ? "btn-primary flex items-center gap-2"
    : "btn-secondary flex items-center gap-2";

  return (
    <button onClick={handleExport} className={buttonClasses}>
      <FaFileCsv />
      <FaDownload className="text-sm" />
      {label}
    </button>
  );
};

export default ExportButton;