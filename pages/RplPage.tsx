import React, { useState, useContext, useRef, useMemo, useEffect } from 'react';
import * as xlsx from 'xlsx';
import { DataContext } from '../context/DataContext';
import type { RPL } from '../types';
import { EditIcon, DeleteIcon, ArrowUpTrayIcon } from '../components/icons';

const RplFormModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rpl: Omit<RPL, 'id'>) => void;
  rplToEdit?: RPL | null;
}> = ({ isOpen, onClose, onSubmit, rplToEdit }) => {
  const [name, setName] = useState(rplToEdit?.name || '');
  const [address, setAddress] = useState(rplToEdit?.address || '');

  React.useEffect(() => {
    if (isOpen) {
        setName(rplToEdit?.name || '');
        setAddress(rplToEdit?.address || '');
    }
  }, [rplToEdit, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && address) {
      onSubmit({ name, address });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity duration-300 ease-in-out" onClick={onClose}>
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 ease-in-out scale-95" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-6 text-slate-800">{rplToEdit ? 'Edit RPL' : 'Add New RPL'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700">Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"/>
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-slate-700">Address</label>
            <textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} required rows={3} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"></textarea>
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm transition-colors">{rplToEdit ? 'Save Changes' : 'Add RPL'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};


const RplPage: React.FC = () => {
  const context = useContext(DataContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rplToEdit, setRplToEdit] = useState<RPL | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);
  const selectAllCheckboxRef = useRef<HTMLInputElement>(null);

  if (!context) return <div>Loading...</div>;

  const { rpls, addRpl, updateRpl, deleteRpl, bulkAddRpls, deleteMultipleRpls } = context;

  const filteredRpls = useMemo(() => {
    const lowercasedTerm = searchTerm.toLowerCase();
    if (!lowercasedTerm) return rpls;
    return rpls.filter(rpl =>
      rpl.name.toLowerCase().includes(lowercasedTerm) ||
      rpl.address.toLowerCase().includes(lowercasedTerm)
    );
  }, [rpls, searchTerm]);

  const duplicateIds = useMemo(() => {
    const seen = new Map<string, string>();
    const duplicates = new Set<string>();
    rpls.forEach(rpl => {
        const key = `${rpl.name.trim().toLowerCase()}|${rpl.address.trim().toLowerCase()}`;
        if (seen.has(key)) {
            duplicates.add(seen.get(key)!);
            duplicates.add(rpl.id);
        } else {
            seen.set(key, rpl.id);
        }
    });
    return duplicates;
  }, [rpls]);

  useEffect(() => {
    if (selectAllCheckboxRef.current) {
        const filteredIds = new Set(filteredRpls.map(r => r.id));
        const selectedInFilter = Array.from(selectedIds).filter(id => filteredIds.has(id));

        const numFiltered = filteredRpls.length;
        const numSelectedInFilter = selectedInFilter.length;

        if (numFiltered > 0) {
            selectAllCheckboxRef.current.checked = numSelectedInFilter === numFiltered;
            selectAllCheckboxRef.current.indeterminate = numSelectedInFilter > 0 && numSelectedInFilter < numFiltered;
        } else {
            selectAllCheckboxRef.current.checked = false;
            selectAllCheckboxRef.current.indeterminate = false;
        }
    }
  }, [selectedIds, filteredRpls]);

  const handleEdit = (rpl: RPL) => {
    setRplToEdit(rpl);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setRplToEdit(null);
    setIsModalOpen(true);
  };

  const handleSubmitForm = (rpl: Omit<RPL, 'id'>) => {
    if (rplToEdit) {
      updateRpl(rplToEdit.id, rpl);
    } else {
      addRpl(rpl);
    }
  };
  
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
        setSelectedIds(prev => new Set([...prev, ...filteredRpls.map(c => c.id)]));
    } else {
        const filteredIds = new Set(filteredRpls.map(c => c.id));
        setSelectedIds(prev => new Set(Array.from(prev).filter(id => !filteredIds.has(id))));
    }
  };

  const handleSelectOne = (id: string) => {
    setSelectedIds(prev => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            newSet.add(id);
        }
        return newSet;
    });
  };

  const handleDeleteSelected = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedIds.size} selected RPL entries?`)) {
        deleteMultipleRpls(Array.from(selectedIds));
        setSelectedIds(new Set());
    }
  };

  const handleDeleteDuplicates = () => {
    const seen = new Set<string>();
    const idsToDelete: string[] = [];
    rpls.forEach(rpl => {
        const key = `${rpl.name.trim().toLowerCase()}|${rpl.address.trim().toLowerCase()}`;
        if (seen.has(key)) {
            idsToDelete.push(rpl.id);
        } else {
            seen.add(key);
        }
    });

    if (idsToDelete.length > 0 && window.confirm(`Found ${idsToDelete.length} duplicate RPL entries. Do you want to delete them, keeping one copy of each?`)) {
        deleteMultipleRpls(idsToDelete);
    } else if (idsToDelete.length === 0) {
        alert("No duplicates found.");
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = xlsx.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json = xlsx.utils.sheet_to_json(worksheet, { header: 1 });
      
      const newRpls = json.slice(1).map((row: any) => ({
        name: String(row[0] || ''),
        address: String(row[1] || ''),
      })).filter(r => r.name && r.address);

      if (newRpls.length > 0) {
        bulkAddRpls(newRpls);
        alert(`${newRpls.length} RPL entries added successfully!`);
      } else {
        alert('No valid RPL data found in the Excel file. Please ensure columns are "Name" and "Address".');
      }
    };
    reader.readAsArrayBuffer(file);
    if(fileInputRef.current) fileInputRef.current.value = "";
  };


  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
        <h1 className="text-3xl font-bold text-slate-800">Manage Restricted Parties (RPL)</h1>
        <div className="w-full sm:max-w-xs">
            <input
                type="text"
                placeholder="Search by name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
            />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button onClick={handleAdd} className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-sm hover:bg-indigo-700 transition-all transform hover:-translate-y-0.5">
            Add RPL
        </button>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".xlsx, .xls" id="bulk-upload-rpl" />
        <label htmlFor="bulk-upload-rpl" className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg shadow-sm hover:bg-green-700 transition-all transform hover:-translate-y-0.5">
            <ArrowUpTrayIcon /> Bulk Upload
        </label>
        {selectedIds.size > 0 && (
            <button onClick={handleDeleteSelected} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg shadow-sm hover:bg-red-700 transition-all transform hover:-translate-y-0.5">
                <DeleteIcon /> Delete Selected ({selectedIds.size})
            </button>
        )}
        {duplicateIds.size > 0 && (
            <button onClick={handleDeleteDuplicates} className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow-sm hover:bg-yellow-600 transition-all transform hover:-translate-y-0.5">
                Clean {duplicateIds.size > 1 ? `${Math.floor(duplicateIds.size / 2)}` : ''} Duplicates
            </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-4 py-3">
                  <input
                      ref={selectAllCheckboxRef}
                      type="checkbox"
                      onChange={handleSelectAll}
                      className="h-4 w-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      aria-label="Select all RPL entries"
                  />
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Address</th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {filteredRpls.map((rpl, index) => (
              <tr key={rpl.id} className={duplicateIds.has(rpl.id) ? 'bg-yellow-100' : (index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                 <td className="px-4 py-4">
                    <input
                        type="checkbox"
                        checked={selectedIds.has(rpl.id)}
                        onChange={() => handleSelectOne(rpl.id)}
                        className="h-4 w-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                        aria-label={`Select RPL ${rpl.name}`}
                    />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{rpl.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{rpl.address}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                  <button onClick={() => handleEdit(rpl)} className="text-indigo-600 hover:text-indigo-800 p-1 rounded-full hover:bg-indigo-100 transition-colors"><EditIcon /></button>
                  <button onClick={() => deleteRpl(rpl.id)} className="text-red-600 hover:text-red-800 p-1 rounded-full hover:bg-red-100 transition-colors"><DeleteIcon /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <RplFormModal
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleSubmitForm} 
        rplToEdit={rplToEdit}
      />
    </div>
  );
};

export default RplPage;
