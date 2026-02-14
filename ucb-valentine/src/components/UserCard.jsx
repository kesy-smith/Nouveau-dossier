import React from 'react';
import { Gift, Mail, Heart, User, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function UserCard({ user, onGift, onMessage }) {
    const isFemale = user.gender === 'Femme';
    const avatarUrl = `https://api.dicebear.com/7.x/micah/svg?seed=${user.avatarSeed}&radius=50&backgroundColor=${isFemale ? 'ffdfde' : 'e0f2fe'}`;

    const renderWishBadge = (wish) => {
        switch (wish) {
            case 'Donner':
                return <span className="bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 px-2 py-0.5 rounded-full text-xs font-semibold">Veut donner</span>;
            case 'Recevoir':
                return <span className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 px-2 py-0.5 rounded-full text-xs font-semibold">Veut recevoir</span>;
            default:
                return <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 px-2 py-0.5 rounded-full text-xs font-semibold">Échange</span>;
        }
    };

    return (
        <div className="glass dark:bg-slate-800/40 p-4 rounded-xl flex items-center justify-between transition-all hover:scale-[1.02] active:scale-95 mb-3 group relative overflow-hidden shadow-sm dark:shadow-rose-900/20 border-white/40 dark:border-white/5">
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent translate-x-[-100%] group-hover:animate-shimmer pointer-events-none" />

            <div className="flex items-center space-x-4">
                <div className="relative">
                    <img
                        src={avatarUrl}
                        alt={user.surname}
                        className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-700 shadow-sm bg-white dark:bg-slate-800 object-cover"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-800 rounded-full p-0.5 shadow-sm">
                        {user.gender === 'Femme' ? <Heart size={10} className="text-rose-500 fill-rose-500" /> : <Sparkles size={10} className="text-sky-500 fill-sky-500" />}
                    </div>
                </div>
                <div>
                    <h3 className="font-outfit font-bold text-slate-800 dark:text-slate-100 text-lg">{user.surname}</h3>
                    <div className="mt-1 flex gap-2 items-center flex-wrap">
                        {renderWishBadge(user.wish)}
                        {user.zodiac && <span className="text-[10px] text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/50 px-1.5 py-0.5 rounded">{user.zodiac}</span>}
                    </div>
                </div>
            </div>

            <div className="flex items-center space-x-2">
                <button
                    onClick={() => onGift(user)}
                    className="p-2 rounded-full bg-rose-50 dark:bg-rose-900/20 hover:bg-rose-100 dark:hover:bg-rose-800/40 text-rose-500 dark:text-rose-400 transition-colors shadow-sm active:scale-90"
                    title="Faire un cadeau"
                >
                    <Gift size={20} />
                </button>
                <button
                    onClick={() => onMessage(user)}
                    className="p-2 rounded-full bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-800/40 text-indigo-500 dark:text-indigo-400 transition-colors shadow-sm active:scale-90"
                    title="Envoyer un mot doux"
                >
                    <Mail size={20} />
                </button>
            </div>
        </div>
    );
}
