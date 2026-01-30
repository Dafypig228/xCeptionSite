import React from 'react';
import { Section } from '../types';

interface NavbarProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: Section.HOME, label: '01 // HOME' },
    { id: Section.ABOUT, label: '02 // MISSION' },
    { id: Section.TEAM, label: '03 // SQUAD' },
    { id: Section.ROBOT, label: '04 // PANDA' },
    { id: Section.CONTACT, label: '05 // LINK' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference text-white">
      <div className="flex items-center justify-between px-6 py-6 md:px-12">
        <div 
            className="cursor-pointer group" 
            onClick={() => setActiveSection(Section.HOME)}
        >
            <h1 className="font-display text-4xl tracking-tighter leading-none text-white group-hover:text-gray-300 transition-colors">
                ROBO<span className="text-transparent text-outline-brand">CORE</span>
            </h1>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
            <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:text-white ${
                activeSection === item.id
                    ? 'text-white border-b-2 border-white'
                    : 'text-gray-500'
                }`}
            >
                {item.label}
            </button>
            ))}
        </div>

        <div className="md:hidden">
             <button className="text-white text-2xl">
                 <i className="fas fa-bars"></i>
             </button>
        </div>
      </div>
    </nav>
  );
};