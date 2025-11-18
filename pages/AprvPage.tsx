import React, { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import type { AprvData } from '../types';
import { useClipboard } from '../hooks/useClipboard';
import { CopyIcon, CheckIcon, DeleteIcon } from '../components/icons';

const ApprovalRow: React.FC<{ data: AprvData; index: number; onDelete: (id: string) => void }> = ({ data, index, onDelete }) => {
    const [copyStatus, copy] = useClipboard();

    return (
        <tr className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
            <td className="px-4 py-3 align-top text-sm font-medium text-slate-800">{data.applyingFor}</td>
            <td className="px-4 py-3 align-top text-sm text-slate-600">
                <div className="flex justify-between items-start gap-2">
                    <p className="flex-grow">{data.approval}</p>
                    <button
                        onClick={() => copy(data.approval)}
                        className="flex-shrink-0 flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-indigo-600 bg-indigo-100 rounded-lg hover:bg-indigo-200 transition"
                        aria-label={`Copy approval for ${data.applyingFor}`}
                    >
                        {copyStatus === 'copied' ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
                        <span className="hidden sm:inline">{copyStatus === 'copied' ? 'Copied' : 'Copy'}</span>
                    </button>
                </div>
            </td>
            <td className="px-4 py-3 align-top text-sm text-slate-600">{data.additionalComments}</td>
            <td className="px-4 py-3 align-top text-sm text-slate-600">{data.remarks}</td>
            <td className="px-4 py-3 align-top text-center">
                 <button 
                    onClick={() => onDelete(data.id)} 
                    className="text-slate-400 hover:text-red-600 p-1 rounded-full hover:bg-red-100 transition-colors"
                    aria-label={`Delete approval for ${data.applyingFor}`}
                >
                    <DeleteIcon className="h-5 w-5" />
                </button>
            </td>
        </tr>
    );
};


const AprvPage: React.FC = () => {
    const context = useContext(DataContext);
    const [applyingFor, setApplyingFor] = useState('');
    const [approval, setApproval] = useState('');
    const [additionalComments, setAdditionalComments] = useState('');
    const [remarks, setRemarks] = useState('');

    if (!context) {
        return <div>Loading...</div>;
    }

    const { aprvs, addAprv, deleteAprv } = context;
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (applyingFor.trim() && approval.trim()) {
            addAprv({ applyingFor, approval, additionalComments, remarks });
            setApplyingFor('');
            setApproval('');
            setAdditionalComments('');
            setRemarks('');
        } else {
            alert('"Applying For" and "Approval" fields are required.');
        }
    };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Approval Information</h1>
        <p className="mt-2 text-md text-slate-600">A reference table for standard approvals. You can add new entries or delete existing ones.</p>
      </div>
      
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-full">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-1/4">Applying for</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-1/3">Approval</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-1/4">Additional comments</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Remarks</th>
              <th scope="col" className="relative px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {aprvs.map((item, index) => (
              <ApprovalRow key={item.id} data={item} index={index} onDelete={deleteAprv} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="pt-8 border-t border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Add New Approval Entry</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <div className="md:col-span-2">
                <label htmlFor="applyingFor" className="block text-sm font-medium text-slate-700">Applying For</label>
                <input type="text" id="applyingFor" value={applyingFor} onChange={(e) => setApplyingFor(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"/>
            </div>
            <div className="md:col-span-2">
                <label htmlFor="approval" className="block text-sm font-medium text-slate-700">Approval</label>
                <textarea id="approval" value={approval} onChange={(e) => setApproval(e.target.value)} required rows={3} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"></textarea>
            </div>
            <div>
                <label htmlFor="additionalComments" className="block text-sm font-medium text-slate-700">Additional Comments</label>
                <input type="text" id="additionalComments" value={additionalComments} onChange={(e) => setAdditionalComments(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"/>
            </div>
            <div>
                <label htmlFor="remarks" className="block text-sm font-medium text-slate-700">Remarks</label>
                <input type="text" id="remarks" value={remarks} onChange={(e) => setRemarks(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"/>
            </div>
            <div className="md:col-span-2 flex justify-end">
                <button type="submit" className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 transition-colors transform hover:-translate-y-0.5">
                    Add Entry
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default AprvPage;