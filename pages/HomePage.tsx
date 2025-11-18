import React, { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import type { Customer, RPL } from '../types';
import SearchableInput from '../components/SearchableInput';
import { useClipboard } from '../hooks/useClipboard';
import { CopyIcon, CheckIcon, SparklesIcon } from '../components/icons';
import getAi from '../googleApiConfig';

const HomePage: React.FC = () => {
  const context = useContext(DataContext);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedRpl, setSelectedRpl] = useState<RPL | null>(null);
  const [customerQuery, setCustomerQuery] = useState('');
  const [rplQuery, setRplQuery] = useState('');
  const [result, setResult] = useState<string>('');
  const [copyStatus, copy] = useClipboard();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!context) {
    return <div>Loading...</div>;
  }

  const { customers, rpls } = context;

  const handleGenerate = async () => {
    if (selectedCustomer && selectedRpl) {
        setIsLoading(true);
        setError(null);
        setResult('');
        try {
            const ai = getAi();
            const prompt = `You are a trade compliance analyst. Your task is to compare a customer against a Restricted Party List (RPL) entity and determine if they are a match. Provide a concise reason for your conclusion. Here is the data:

**Customer:**
Name: ${selectedCustomer.name}
Address: ${selectedCustomer.address}

**RPL Entity:**
Name: ${selectedRpl.name}
Address: ${selectedRpl.address}

Based on this information, are they a likely match? Provide a standard comment explaining your reasoning. 
Start your response with a standard prefix like 'SPLF - False SPL Match' if it's not a match, or 'SPLM - Potential SPL Match' if it is a potential match. 
Then provide the comparison details in the format:
Customer
Name- ${selectedCustomer.name}
address- ${selectedCustomer.address}

RPL - 
Name - ${selectedRpl.name}
address - ${selectedRpl.address}`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });

            setResult(response.text);
        } catch (e) {
            console.error(e);
            setError('An error occurred while generating the comment. Please check the console for details and try again.');
        } finally {
            setIsLoading(false);
        }
    } else {
        setResult('');
    }
  };

  const handleClear = () => {
    setSelectedCustomer(null);
    setSelectedRpl(null);
    setResult('');
    setCustomerQuery('');
    setRplQuery('');
    setError(null);
  };
  
  const handleCustomerSelect = (customer: Customer | null) => {
    setSelectedCustomer(customer);
  }

  const handleRplSelect = (rpl: RPL | null) => {
    setSelectedRpl(rpl);
  }


  const isGenerateDisabled = !selectedCustomer || !selectedRpl || isLoading;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Screening Portal</h1>
        <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">Select a customer and a restricted party to generate a screening comment.</p>
      </div>
      <div className="bg-white/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200/80 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Search Customer</label>
            <SearchableInput<Customer>
              placeholder="Type to search customers..."
              data={customers}
              onSelect={handleCustomerSelect}
              displayKey="name"
              value={customerQuery}
              onChange={(e) => setCustomerQuery(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Search Restricted Party (RPL)</label>
            <SearchableInput<RPL>
              placeholder="Type to search RPLs..."
              data={rpls}
              onSelect={handleRplSelect}
              displayKey="name"
              value={rplQuery}
              onChange={(e) => setRplQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={handleGenerate}
            disabled={isGenerateDisabled}
            className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
            ) : (
                <>
                  <SparklesIcon />
                  Generate with AI
                </>
            )}
          </button>
          <button
            onClick={handleClear}
            disabled={isLoading}
            className="w-full sm:w-auto px-8 py-3 bg-slate-200 text-slate-700 font-semibold rounded-lg shadow-sm hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear Selection
          </button>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg max-w-4xl mx-auto" role="alert">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="bg-white/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200/80 max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-slate-800 flex items-center gap-2">
                <SparklesIcon className="text-indigo-500" />
                AI Generated Comment
            </h2>
            <button
              onClick={() => copy(result)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-lg hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              {copyStatus === 'copied' ? <CheckIcon /> : <CopyIcon />}
              {copyStatus === 'copied' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre className="bg-slate-100/80 p-4 rounded-lg whitespace-pre-wrap font-sans text-slate-700 text-sm border border-slate-200">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
};

export default HomePage;
