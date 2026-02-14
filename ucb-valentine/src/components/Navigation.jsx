import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Briefcase, HelpCircle } from 'lucide-react'; // Added HelpCircle
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Navigation() {
    const location = useLocation();

    const navItems = [
        {
            path: '/home',
            label: 'Découvrir',
            icon: Home
        },
        {
            path: '/vault',
            label: 'Mon Coffre',
            icon: Briefcase
        }
    ];

    if (location.pathname === '/login') return null;

    return (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 glass dark:bg-slate-900/60 rounded-full px-6 py-3 flex items-center justify-center space-x-8 shadow-xl border border-white/40 dark:border-white/10 transition-colors">
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) => twMerge(
                        "flex flex-col items-center justify-center transition-all duration-300 group relative",
                        isActive ? "text-rose-600 dark:text-rose-400 scale-110" : "text-slate-500 dark:text-slate-400 hover:text-rose-400 dark:hover:text-rose-300"
                    )}
                >
                    <item.icon className="w-6 h-6 mb-1" strokeWidth={2.5} />
                    <span className="text-[10px] uppercase font-bold tracking-wider">{item.label}</span>

                    {/* Active Indicator */}
                    <span className={twMerge(
                        "absolute -bottom-1 w-1 h-1 bg-rose-500 rounded-full transition-all duration-300",
                        location.pathname === item.path ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    )} />
                </NavLink>
            ))}

            {/* Help Button - using a hash link or just a separate button? Let's use a button that scrolls or opens modal.
          Actually, let's keep it simple and maybe add a HashLink or just a NavLink to a help route if provided.
          For now, I'll stick to 2 tabs as per original spec, but user asked for "Help/Guide". 
          I will add a small help button floating separately or maybe in the header.
          Nav is strictly for main views.
          Let's put the help button in the Header.
      */}
        </nav>
    );
}
