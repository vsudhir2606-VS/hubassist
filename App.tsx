import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CustomersPage from './pages/CustomersPage';
import RplPage from './pages/RplPage';
import CommentsPage from './pages/CommentsPage';
import CountriesPage from './pages/CountriesPage';
import AprvPage from './pages/AprvPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />
      <main className="p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/customers" element={<CustomersPage />} />
              <Route path="/rpl" element={<RplPage />} />
              <Route path="/comments" element={<CommentsPage />} />
              <Route path="/countries" element={<CountriesPage />} />
              <Route path="/aprv" element={<AprvPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;