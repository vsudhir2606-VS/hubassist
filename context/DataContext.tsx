import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import * as xlsx from 'xlsx';
import type { Customer, RPL, Comment, AprvData } from '../types';

interface DataContextProps {
  customers: Customer[];
  rpls: RPL[];
  comments: Comment[];
  aprvs: AprvData[];
  addCustomer: (customer: Omit<Customer, 'id'>) => void;
  updateCustomer: (id: string, updatedCustomer: Omit<Customer, 'id'>) => void;
  deleteCustomer: (id: string) => void;
  bulkAddCustomers: (newCustomers: Omit<Customer, 'id'>[]) => void;
  deleteMultipleCustomers: (ids: string[]) => void;
  addRpl: (rpl: Omit<RPL, 'id'>) => void;
  updateRpl: (id: string, updatedRpl: Omit<RPL, 'id'>) => void;
  deleteRpl: (id: string) => void;
  bulkAddRpls: (newRpls: Omit<RPL, 'id'>[]) => void;
  deleteMultipleRpls: (ids: string[]) => void;
  addComment: (text: string) => void;
  deleteComment: (id: string) => void;
  addAprv: (aprv: Omit<AprvData, 'id'>) => void;
  deleteAprv: (id: string) => void;
  importDataFromExcel: (file: File) => void;
  exportDataToExcel: () => void;
  clearAllData: () => void;
}

export const DataContext = createContext<DataContextProps | undefined>(undefined);

const initialCustomers: Customer[] = [
    { id: 'cust1', name: 'John Doe Corp', address: '123 Main St, Anytown, USA' },
    { id: 'cust2', name: 'Jane Smith Inc', address: '456 Oak Ave, Somecity, USA' },
    { id: 'cust3', name: 'Global Exports LLC', address: '789 Pine Ln, Otherville, USA' },
];

const initialRpls: RPL[] = [
    { id: 'rpl1', name: 'Restricted Entity A', address: '101 Restricted Blvd, Noway, USA' },
    { id: 'rpl2', name: 'Sanctioned Org B', address: '202 Sanction St, Blocked, USA' },
    { id: 'rpl3', name: 'John Doe Company', address: '123 Main Street, Anytown, USA' },
];

const initialCommentsData: string[] = [
  "SPLF - False SPL Match- Customer  and RPL are different. Two Different Individuals",
  "SPLF - False SPL Match- Customer  and RPL are different.Both the Country are different.",
  "SPLF - False SPL Match- Customer name match that of the RPL name. The address is different.",
  "SPLF - False SPL Match- Customer  and RPL are different. Individual vs Entity.",
  "SPLF - False SPL Match- Customer and RPL are different.",
  "SPLE -Eligible for SPL Exemption - The customer is an HP entity and qualifies for an exemption.",
  "APRV - Released as per MDCP Process Chart - Conditional Hold",
  "APSP- Approved by GT Trade Compliance as simplified NPS process- CDAX order",
  "NPSE - Eligible for NPS Exemption - The customer is a US Government Agency and qualifies for an exemption.",
  "NPSE - Eligible for NPS Exemption - The customer is located in the US and qualifies for an exemption.",
  "KWDF- False Keyword Match - XXXX was the keyword that matched the customer’s name. This customer does not participate in activities of concern. See website: WWW.XXXX",
  "NPSA - NPS OK all Locations -Screening ID# NPxxxxxxxx with green/white status.",
  "NPST - NPS OK this Locations -Screening ID# NPxxxxxxxx with green/white status.",
  "EMBF - False ZEMB Match - Our customer is in the business of See website:",
  "EMBF - False ZEMB Match - Locked is the individual Person and not related to embargo country.",
  "EMBN - Delivery to Non-Embargoed Country-Embassy of a non-embargoed country in a non-embargoed country.",
  "EMBN - Delivery to Non-Embargoed Country-Consulate of a non-embargoed country in a non-embargoed country."
];

const initialComments: Comment[] = initialCommentsData.map((text, index) => ({
  id: `comment_${index + 1}`,
  text,
}));

const initialAprvData: Omit<AprvData, 'id'>[] = [
    { applyingFor: 'HUAWEI CHINA / LIKP (deliveries)', approval: 'APRV.-SO previously authorized per US License. Approved by bridget.kat.van-herp@hp.com. Dated on Tuesday, March 29, 2022 10:41AM', additionalComments: 'The rest of orders on Huawei for all countries are escalated to Bridget', remarks: '' },
    { applyingFor: 'ICSO', approval: 'Approval from Mark (Export compliance officer) exempting ICSOs from reconciliation. Approval renewed on May 1st 2025 as interim solution.', additionalComments: 'ICSO that are exact matches are to be released using the same approval used for the SO stating that relation in the comment.', remarks: 'Dtype-ZIC/ZDC' },
    { applyingFor: 'ZYME (Only for SPLF) Can be applied for multiple lines', approval: 'APRV-Approval from Nestor Quiñones (TC Director) and Mark Burleson (Export compliance officer) To Release transaction on hold as an interim solution. June 2nd-2025', additionalComments: 'Exact matches, CNUEL, Huawei are NOT included here', remarks: 'This approval will apply only for missing country and Address for False match cases.' },
    { applyingFor: 'BUSINESS PARTNERS (MDCP02) Conditional holds', approval: 'APRV - Released as per MDCP Process Chart - Conditional Hold', additionalComments: 'All the exact matches that are conditional holds and under this logical system, can be released. MDCP02 is a logical system for Customers.', remarks: 'CN customers needs to be escalatd to language experts(Pratik/Lija)' },
    { applyingFor: 'CNUEL - BAE Systems PLC', approval: 'APRV.- Nov 04th, 2024- Customer "BAE Systems plc" (to be filled with customer\'s name), has no relation with BAE Systems Land an Armament, OK to release, per Export Compliance team (Bridget).', additionalComments: 'Handled by the entire Team', remarks: 'This approval will apply for Sales Orders(BUS2032) & Delivery Orders (LIKP)' },
    { applyingFor: 'CNUEL - Contracts', approval: 'APRV -Confirmed by Bridget Van Herp in meeting May 5th - There is not a shipment involved on Contracts, it can be released. Sent: Monday, May 6, 2024 12:21 PM', additionalComments: 'Handled by the entire Team', remarks: 'Only for Contract (BUS2034)' },
    { applyingFor: 'CNUEL - ZYME', approval: 'ZYME - This screening is to only release compensation to Business Partners based on a review of end customers visible to HP. There is no physical export to these end customers. From: Bridget VanHerp April 9th 2024', additionalComments: 'Handled by the entire Team', remarks: '' },
    { applyingFor: 'CNUEL - Teradici', approval: 'APRVD- From: Van Herp, Bridget <bridget.kat.van-herp@hp.com> Sent: Wednesday, January 22, 2025 12:30 PM- Approve to release CNUEL / TERADICI PARTNERS, the server is not in CN.', additionalComments: 'Handled by the entire Team. Teradici manages software to be downloaded by the customer, the server is in US', remarks: '' },
    { applyingFor: 'CNUEL - PDAPI Customers', approval: 'APRVD- From: Van Herp, Bridget <bridget.kat.van-herp@hp.com> Sent: Wednesday, January 22, 2025 12:28 PM- Approve to release CNUEL / PDAPI CUSTOMERS. This is approved for SW licenses being delivered virtually.', additionalComments: 'Handled by the entire Team. PDAP also manages software to be downloaded by the customer, the server is in US.', remarks: '' },
    { applyingFor: 'CNUEL - MONETA', approval: 'Moneta – This screening is only to release business partner holds to be able to bill customers for Instant Ink subscriptions. There is no physical export by releasing the business partner. If there is any physical export a sales order is created in GTS separately and is screened through GTS. From: Bridget VanHerp April 9th 2024', additionalComments: 'Handled by the entire Team', remarks: '' },
    { applyingFor: 'CNUEL - MMDCP12', approval: 'APRV - Released as per MDCP Process Chart - Conditional Hold/ This approval of MDCP 12 is going to be only for CNUEL customers. From: Van Herp, Bridget bridget.kat.van-herp@hp.com Sent: Monday, January 6, 2025 2:47 PM', additionalComments: 'Handled by the entire Team', remarks: 'Only for conditional hold' },
    { applyingFor: 'RU Reseller', approval: 'Approval granted by Nestor Quinones (Head of Trade Compliance and Legal Counsel) to release transactions previously placed on hold due to deal/reseller screening, under the condition that all business partners involved in the transaction have been fully screened and pose no compliance risk, and there is no evidence indicating that the reseller responsible for the hold is participating in the transaction. Valid from 09/01/2025.', additionalComments: 'Handled by the entire Team', remarks: 'RU resellers along with Exact match cases needs to be escalated for approvals.' }
];

const initialAprvs: AprvData[] = initialAprvData.map((item, index) => ({
    ...item,
    id: `aprv_${index + 1}`
}));


export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [customers, setCustomers] = useState<Customer[]>(() => {
    try {
      const localData = localStorage.getItem('customers');
      return localData ? JSON.parse(localData) : initialCustomers;
    } catch (error) {
      return initialCustomers;
    }
  });

  const [rpls, setRpls] = useState<RPL[]>(() => {
    try {
      const localData = localStorage.getItem('rpls');
      return localData ? JSON.parse(localData) : initialRpls;
    } catch (error) {
      return initialRpls;
    }
  });

  const [comments, setComments] = useState<Comment[]>(() => {
    try {
      const localData = localStorage.getItem('comments');
      return localData ? JSON.parse(localData) : initialComments;
    } catch (error) {
      return initialComments;
    }
  });

  const [aprvs, setAprvs] = useState<AprvData[]>(() => {
    try {
      const localData = localStorage.getItem('aprvs');
      return localData ? JSON.parse(localData) : initialAprvs;
    } catch (error) {
      return initialAprvs;
    }
  });

  useEffect(() => {
    localStorage.setItem('customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('rpls', JSON.stringify(rpls));
  }, [rpls]);

  useEffect(() => {
    localStorage.setItem('comments', JSON.stringify(comments));
  }, [comments]);

  useEffect(() => {
    localStorage.setItem('aprvs', JSON.stringify(aprvs));
  }, [aprvs]);

  const addCustomer = useCallback((customer: Omit<Customer, 'id'>) => {
    setCustomers(prev => [...prev, { ...customer, id: `cust_${new Date().getTime()}` }]);
  }, []);

  const updateCustomer = useCallback((id: string, updatedCustomer: Omit<Customer, 'id'>) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...updatedCustomer, id } : c));
  }, []);

  const deleteCustomer = useCallback((id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
  }, []);
  
  const deleteMultipleCustomers = useCallback((ids: string[]) => {
    const idsSet = new Set(ids);
    setCustomers(prev => prev.filter(c => !idsSet.has(c.id)));
  }, []);

  const bulkAddCustomers = useCallback((newCustomers: Omit<Customer, 'id'>[]) => {
    const customersWithIds = newCustomers.map((c, i) => ({ ...c, id: `cust_${new Date().getTime()}_${i}` }));
    setCustomers(prev => [...prev, ...customersWithIds]);
  }, []);

  const addRpl = useCallback((rpl: Omit<RPL, 'id'>) => {
    setRpls(prev => [...prev, { ...rpl, id: `rpl_${new Date().getTime()}` }]);
  }, []);

  const updateRpl = useCallback((id: string, updatedRpl: Omit<RPL, 'id'>) => {
    setRpls(prev => prev.map(r => r.id === id ? { ...updatedRpl, id } : r));
  }, []);

  const deleteRpl = useCallback((id: string) => {
    setRpls(prev => prev.filter(r => r.id !== id));
  }, []);
  
  const deleteMultipleRpls = useCallback((ids: string[]) => {
    const idsSet = new Set(ids);
    setRpls(prev => prev.filter(r => !idsSet.has(r.id)));
  }, []);

  const bulkAddRpls = useCallback((newRpls: Omit<RPL, 'id'>[]) => {
    const rplsWithIds = newRpls.map((r, i) => ({ ...r, id: `rpl_${new Date().getTime()}_${i}` }));
    setRpls(prev => [...prev, ...rplsWithIds]);
  }, []);

  const addComment = useCallback((text: string) => {
    setComments(prev => [...prev, { text, id: `comment_${new Date().getTime()}` }]);
  }, []);

  const deleteComment = useCallback((id: string) => {
    setComments(prev => prev.filter(c => c.id !== id));
  }, []);
  
  const addAprv = useCallback((aprv: Omit<AprvData, 'id'>) => {
    setAprvs(prev => [...prev, { ...aprv, id: `aprv_${new Date().getTime()}` }]);
  }, []);

  const deleteAprv = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to delete this approval entry?')) {
        setAprvs(prev => prev.filter(a => a.id !== id));
    }
  }, []);

  const exportDataToExcel = useCallback(() => {
    const customerSheet = xlsx.utils.json_to_sheet(customers);
    const rplSheet = xlsx.utils.json_to_sheet(rpls);
    const commentSheet = xlsx.utils.json_to_sheet(comments);
    const aprvSheet = xlsx.utils.json_to_sheet(aprvs);

    const workbook = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(workbook, customerSheet, "Customers");
    xlsx.utils.book_append_sheet(workbook, rplSheet, "RPLs");
    xlsx.utils.book_append_sheet(workbook, commentSheet, "Comments");
    xlsx.utils.book_append_sheet(workbook, aprvSheet, "APRV");

    xlsx.writeFile(workbook, "tcs-hub-assist-backup.xlsx");
  }, [customers, rpls, comments, aprvs]);
  
  const importDataFromExcel = useCallback((file: File) => {
    if (!window.confirm('Are you sure you want to import data from this Excel file? This will overwrite all existing customers, RPLs, comments, and approvals.')) {
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = new Uint8Array(e.target?.result as ArrayBuffer);
            const workbook = xlsx.read(data, { type: 'array' });
            
            const customerSheet = workbook.Sheets["Customers"];
            const rplSheet = workbook.Sheets["RPLs"];
            const commentSheet = workbook.Sheets["Comments"];
            const aprvSheet = workbook.Sheets["APRV"];

            if (!customerSheet || !rplSheet || !commentSheet || !aprvSheet) {
                throw new Error("Invalid Excel file. It must contain 'Customers', 'RPLs', 'Comments', and 'APRV' sheets.");
            }

            const importedCustomers: Customer[] = xlsx.utils.sheet_to_json(customerSheet);
            const importedRpls: RPL[] = xlsx.utils.sheet_to_json(rplSheet);
            const importedComments: Comment[] = xlsx.utils.sheet_to_json(commentSheet);
            const importedAprvs: AprvData[] = xlsx.utils.sheet_to_json(aprvSheet);
            
            if (!Array.isArray(importedCustomers) || !Array.isArray(importedRpls) || !Array.isArray(importedComments) || !Array.isArray(importedAprvs)) {
                 throw new Error("Invalid data structure in one of the sheets.");
            }

            setCustomers(importedCustomers);
            setRpls(importedRpls);
            setComments(importedComments);
            setAprvs(importedAprvs);

            alert('Data imported successfully from Excel!');

        } catch (error) {
            console.error("Failed to import data from Excel:", error);
            alert(`Failed to import data. Please ensure it is a valid Excel file exported from this tool. Error: ${(error as Error).message}`);
        }
    };
    reader.readAsArrayBuffer(file);
  }, []);

  const clearAllData = useCallback(() => {
      setCustomers(initialCustomers);
      setRpls(initialRpls);
      setComments(initialComments);
      setAprvs(initialAprvs);
      alert('All data has been reset to the initial state.');
  }, []);

  return (
    <DataContext.Provider value={{
      customers,
      rpls,
      comments,
      aprvs,
      addCustomer,
      updateCustomer,
      deleteCustomer,
      bulkAddCustomers,
      deleteMultipleCustomers,
      addRpl,
      updateRpl,
      deleteRpl,
      bulkAddRpls,
      deleteMultipleRpls,
      addComment,
      deleteComment,
      addAprv,
      deleteAprv,
      importDataFromExcel,
      exportDataToExcel,
      clearAllData
    }}>
      {children}
    </DataContext.Provider>
  );
};