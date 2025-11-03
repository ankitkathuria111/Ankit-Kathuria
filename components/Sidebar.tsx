
import React from 'react';
import { ViewType } from '../types';
import { DashboardIcon, BookOpenIcon, CalendarIcon } from './icons';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'plan', label: 'Study Plan', icon: BookOpenIcon },
    { id: 'tests', label: 'Mock Tests', icon: CalendarIcon },
  ];

  const getNavItemClasses = (view: ViewType) => {
    const baseClasses = 'flex items-center px-4 py-3 text-slate-600 hover:bg-slate-200 hover:text-slate-800 rounded-lg transition-colors duration-200 cursor-pointer';
    const activeClasses = 'bg-blue-100 text-blue-700 font-semibold';
    return `${baseClasses} ${activeView === view ? activeClasses : ''}`;
  };

  return (
    <aside className="w-64 bg-white p-4 space-y-2 flex-shrink-0 hidden md:block">
      <div className="text-center py-4">
        <h2 className="text-2xl font-bold text-slate-800">CA Prep</h2>
        <p className="text-sm text-slate-500">Jan 2026</p>
      </div>
      <nav>
        <ul>
          {navItems.map(item => (
            <li key={item.id}>
              <a onClick={() => setActiveView(item.id as ViewType)} className={getNavItemClasses(item.id as ViewType)}>
                <item.icon className="h-6 w-6 mr-3" />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export const MobileNav: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
     const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
        { id: 'plan', label: 'Plan', icon: BookOpenIcon },
        { id: 'tests', label: 'Tests', icon: CalendarIcon },
    ];

    const getNavItemClasses = (view: ViewType) => {
        const baseClasses = 'flex flex-col items-center justify-center text-slate-500 flex-1 py-2';
        const activeClasses = 'text-blue-600';
        return `${baseClasses} ${activeView === view ? activeClasses : ''}`;
    }

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-t-lg z-20 flex justify-around border-t">
            {navItems.map(item => (
                <a key={item.id} onClick={() => setActiveView(item.id as ViewType)} className={getNavItemClasses(item.id as ViewType)}>
                    <item.icon className="h-6 w-6 mb-1" />
                    <span className="text-xs">{item.label}</span>
                </a>
            ))}
        </nav>
    );
};

export default Sidebar;
