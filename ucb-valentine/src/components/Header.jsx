import React from 'react';
import { useApp } from '../context/AppContext';
import { Moon, Sun, HelpCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Header({ className, onHelpClick }) {
    const { theme, toggleTheme } = useApp();

    return (
        <header className={twMerge("w-full py-6 flex items-center justify-between relative px-6", className)}>
            <div className="absolute inset-0 bg-transparent flex justify-center items-center pointer-events-none">
                {/* Centered Title container */}
            </div>

            {/* Help Button */}
            <button
                onClick={onHelpClick}
                className="p-2 rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 transition-all text-slate-700 dark:text-rose-200 border border-white/20 shadow-sm z-20"
                title="Comment ça marche ?"
            >
                <HelpCircle size={20} />
            </button>

            <div className="flex flex-col items-center z-10 animate-fade-in mx-auto">
                <div className="flex items-center space-x-2">
                    <div className="relative">
                        <div className="absolute inset-0 bg-rose-500 blur-lg opacity-20 animate-pulse rounded-full"></div>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-10 h-10 text-rose-500 animate-pulse relative z-10 drop-shadow-md"
                        >
                            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                        </svg>
                    </div>
                    <h1 className="font-dancing text-4xl text-rose-600 dark:text-rose-400 font-bold drop-shadow-sm whitespace-nowrap">
                        UCB Valentine
                    </h1>
                </div>
                <div className="mt-1 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm px-3 py-0.5 rounded-full text-xs font-semibold text-rose-500 dark:text-rose-300 shadow-sm border border-rose-100 dark:border-rose-900/30 flex items-center gap-1">
                    <span>🎁</span>
                    <span>{1420 + (gifts ? gifts.length : 0)} cadeaux échangés</span>
                </div>
            </div>

            <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 transition-all text-slate-700 dark:text-rose-200 border border-white/20 shadow-sm z-20"
                title="Changer le thème"
            >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
        </header>
    );
}
