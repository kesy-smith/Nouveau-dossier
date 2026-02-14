import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Navigation } from './Navigation';
import { HelpModal } from './HelpModal';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Layout({ children }) {
    const location = useLocation();
    const [isHelpOpen, setIsHelpOpen] = useState(false);

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-rose-50 to-rose-100 dark:from-slate-900 dark:to-slate-950 flex flex-col transition-colors duration-500">
            {/* Background decorations - floating hearts */}
            <div className="absolute top-20 left-10 w-24 h-24 bg-rose-200/30 dark:bg-rose-900/10 rounded-full blur-2xl animate-float" />
            <div className="absolute bottom-40 right-10 w-32 h-32 bg-rose-300/20 dark:bg-rose-800/10 rounded-full blur-3xl animate-float-delay" />

            <Header className="pt-8 pb-4" onHelpClick={() => setIsHelpOpen(true)} />

            <main className="flex-1 w-full max-w-5xl mx-auto px-4 pb-28 relative z-10 text-slate-800 dark:text-slate-100">
                {children}
            </main>

            <Navigation />

            <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
        </div>
    );
}
