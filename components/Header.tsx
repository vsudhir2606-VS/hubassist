import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, UserGroupIcon, ShieldExclamationIcon, ChatBubbleLeftRightIcon, GlobeAltIcon, Cog6ToothIcon, CheckBadgeIcon } from './icons';

const Header: React.FC = () => {
  const linkClass = "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors";
  const activeLinkClass = "bg-indigo-700 text-white";
  const inactiveLinkClass = "text-slate-300 hover:bg-slate-700 hover:text-white";

  return (
    <header className="bg-slate-800 shadow-md sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-white font-bold text-lg">
              Screening Tool
            </div>
            <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <NavLink to="/" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    <HomeIcon />
                    Home
                  </NavLink>
                  <NavLink to="/customers" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    <UserGroupIcon />
                    Customers
                  </NavLink>
                  <NavLink to="/rpl" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    <ShieldExclamationIcon />
                    RPL
                  </NavLink>
                  <NavLink to="/comments" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    <ChatBubbleLeftRightIcon />
                    Comments
                  </NavLink>
                  <NavLink to="/countries" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    <GlobeAltIcon />
                    Countries
                  </NavLink>
                   <NavLink to="/aprv" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    <CheckBadgeIcon />
                    APRV
                  </NavLink>
                   <NavLink to="/settings" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    <Cog6ToothIcon />
                    Settings
                  </NavLink>
                </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;