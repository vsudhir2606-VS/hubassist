import React, { useContext, useRef } from 'react';
import { DataContext } from '../context/DataContext';
import { ArrowUpTrayIcon, ArrowDownTrayIcon, ShieldExclamationIcon } from '../components/icons';

const SettingsPage: React.FC = () => {
    const context = useContext(DataContext);
    const importInputRef = useRef<HTMLInputElement>(null);

    if (!context) {
        return <div>Loading...</div>;
    }

    const { exportDataToExcel, importDataFromExcel, clearAllData } = context;

    const handleImportClick = () => {
        importInputRef.current?.click();
    };

    const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            importDataFromExcel(file);
        }
        if (event.target) {
            event.target.value = '';
        }
    };

    const handleResetData = () => {
        const password = prompt("This is a destructive action. To reset all application data, please enter the password:");
        if (password === "Hub123") {
            clearAllData();
        } else if (password !== null) { // User didn't click cancel
            alert("Incorrect password. Data reset has been cancelled.");
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-slate-900">Settings</h1>
                <p className="mt-2 text-lg text-slate-600">Manage your application data and settings.</p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200 space-y-6">
                <h2 className="text-2xl font-semibold text-slate-800 border-b border-slate-200 pb-3">Data Management</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="file"
                        ref={importInputRef}
                        onChange={handleFileImport}
                        className="hidden"
                        accept=".xlsx, .xls"
                        id="import-data-input"
                    />
                    <button
                        onClick={handleImportClick}
                        className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 px-4 py-3 text-sm font-medium border border-slate-300 bg-white text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                        title="Restore data from an Excel file. This will overwrite all current data."
                    >
                        <ArrowUpTrayIcon />
                        Restore from Excel
                    </button>
                    <button
                        onClick={exportDataToExcel}
                        className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 px-4 py-3 text-sm font-medium border border-slate-300 bg-white text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                        title="Backup all customers, RPLs, and comments to a single Excel file."
                    >
                        <ArrowDownTrayIcon />
                        Backup to Excel
                    </button>
                </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200 space-y-6">
                <h2 className="text-2xl font-semibold text-slate-800 border-b border-slate-200 pb-3">About This Tool</h2>
                <div>
                    <p className="text-slate-600 mb-4">This tool is designed to streamline the customer screening process. Key features include:</p>
                    <ul className="list-disc list-inside space-y-2 text-slate-700">
                        <li><strong>Customer & RPL Management:</strong> Add, edit, delete, and search your data.</li>
                        <li><strong>Bulk Upload:</strong> Quickly populate customer and RPL lists from Excel files.</li>
                        <li><strong>Duplicate Detection:</strong> Automatically identify and clean duplicate entries.</li>
                        <li><strong>Screening Generation:</strong> Create comparison comments between customers and RPLs.</li>
                        <li><strong>Comment Library:</strong> Manage a list of standard, reusable comments.</li>
                        <li><strong>Reference Data:</strong> Quick lookups for country codes and standard approvals.</li>
                        <li><strong>Data Portability:</strong> Full data backup and restore using Excel.</li>
                    </ul>
                </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-red-200 ring-1 ring-red-100 space-y-4">
                <h2 className="text-2xl font-semibold text-red-800">Danger Zone</h2>
                <div className="flex flex-col sm:flex-row justify-between items-center bg-red-50 p-4 rounded-lg">
                    <div>
                        <h3 className="font-bold text-red-700">Reset All Data</h3>
                        <p className="text-sm text-red-600">This will permanently delete all customers, RPLs, and comments, resetting the application to its initial state. This action cannot be undone.</p>
                    </div>
                    <button
                        onClick={handleResetData}
                        className="mt-3 sm:mt-0 sm:ml-4 flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-sm hover:bg-red-700 transition-colors"
                    >
                        <ShieldExclamationIcon />
                        Reset Application
                    </button>
                </div>
            </div>

        </div>
    );
};

export default SettingsPage;