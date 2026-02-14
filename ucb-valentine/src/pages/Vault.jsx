import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Share2, Clock, MessageCircle, Gift, Info, Truck, CalendarDays } from 'lucide-react';
import { toast } from 'sonner';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Flower2, Music2, Mail, Heart, Coffee, Sun } from 'lucide-react'; // Gift icons

const GIFT_TYPES = {
    'ROSE': { icon: Flower2, label: 'Rose', color: 'text-rose-500', bg: 'bg-rose-100' },
    'CHOCOLAT': { icon: Gift, label: 'Chocolat', color: 'text-amber-700', bg: 'bg-amber-100' },
    'LETTRE': { icon: Mail, label: 'Lettre', color: 'text-stone-600', bg: 'bg-stone-100' },
    'POEME': { icon: Heart, label: 'Poème', color: 'text-pink-500', bg: 'bg-pink-100' },
    'CHANSON': { icon: Music2, label: 'Chanson', color: 'text-violet-500', bg: 'bg-violet-100' },
    'CAFE': { icon: Coffee, label: 'Café', color: 'text-amber-900', bg: 'bg-orange-100' },
    'POSITIVITE': { icon: Sun, label: 'Positivité', color: 'text-yellow-500', bg: 'bg-yellow-100' },
};

export function Vault() {
    const { currentUser, gifts, messages, users } = useApp();
    const [activeTab, setActiveTab] = useState('gifts'); // 'gifts' | 'messages' | 'tracking'

    const myGifts = gifts.filter(g => g.recipientId === currentUser?.id).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const myMessages = messages.filter(m => m.recipientId === currentUser?.id).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const mySentPhysicalGifts = gifts.filter(g => g.senderId === currentUser?.id && g.isPhysical).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const handleShare = async () => {
        const shareData = {
            title: 'UCB Valentine',
            text: `J'ai reçu ${myGifts.length} cadeaux et ${myMessages.length} mots doux sur UCB Valentine ! ❤️`,
            url: window.location.origin
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
                toast.success("Partagé avec succès !");
            } catch (err) {
                console.error('Error sharing:', err);
            }
        } else {
            try {
                await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
                toast.success("Lien copié dans le presse-papier !");
            } catch (err) {
                toast.error("Impossible de copier le lien.");
            }
        }
    };

    const formatDate = (isoString) => {
        const date = new Date(isoString);
        return new Intl.DateTimeFormat('fr-FR', {
            day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'
        }).format(date);
    };

    return (
        <div className="pb-20 pt-4 px-1">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="font-dancing text-3xl text-rose-600 font-bold drop-shadow-sm">Mon Coffre</h2>
                    <p className="text-slate-500 text-xs font-outfit mt-1 flex items-center gap-1">
                        <CalendarDays size={12} /> {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </p>
                </div>
                <button
                    onClick={handleShare}
                    className="p-2.5 rounded-full bg-white text-rose-500 hover:bg-rose-50 shadow-sm border border-rose-100 transition-all active:scale-95"
                    title="Partager mon bilan"
                >
                    <Share2 size={18} />
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-2 mb-6">
                <div
                    onClick={() => setActiveTab('gifts')}
                    className={twMerge(
                        "p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group flex flex-col justify-center",
                        activeTab === 'gifts'
                            ? "bg-gradient-to-br from-rose-500 to-rose-600 text-white border-rose-400 shadow-md shadow-rose-200"
                            : "bg-white/60 text-slate-600 border-white hover:bg-white"
                    )}
                >
                    <div className="absolute right-[-10px] top-[-10px] opacity-10 rotate-12 group-hover:rotate-0 transition-transform">
                        <Gift size={48} />
                    </div>
                    <div className="relative z-10 text-center sm:text-left">
                        <span className="text-2xl sm:text-3xl font-bold font-outfit block">{myGifts.length}</span>
                        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider opacity-80 block truncate">Cadeaux</span>
                    </div>
                </div>

                <div
                    onClick={() => setActiveTab('messages')}
                    className={twMerge(
                        "p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group flex flex-col justify-center",
                        activeTab === 'messages'
                            ? "bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-200"
                            : "bg-white/60 text-slate-600 border-white hover:bg-white"
                    )}
                >
                    <div className="absolute right-[-10px] top-[-10px] opacity-10 rotate-12 group-hover:rotate-0 transition-transform">
                        <MessageCircle size={48} />
                    </div>
                    <div className="relative z-10 text-center sm:text-left">
                        <span className="text-2xl sm:text-3xl font-bold font-outfit block">{myMessages.length}</span>
                        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider opacity-80 block truncate">Mots Doux</span>
                    </div>
                </div>

                <div
                    onClick={() => setActiveTab('tracking')}
                    className={twMerge(
                        "p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group flex flex-col justify-center",
                        activeTab === 'tracking'
                            ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white border-blue-400 shadow-md shadow-blue-200"
                            : "bg-white/60 text-slate-600 border-white hover:bg-white"
                    )}
                >
                    <div className="absolute right-[-10px] top-[-10px] opacity-10 rotate-12 group-hover:rotate-0 transition-transform">
                        <Truck size={48} />
                    </div>
                    <div className="relative z-10 text-center sm:text-left">
                        <span className="text-2xl sm:text-3xl font-bold font-outfit block">{mySentPhysicalGifts.length}</span>
                        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider opacity-80 block truncate">Suivi</span>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="space-y-4 min-h-[40vh]">
                {activeTab === 'gifts' && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 animate-fade-in-up">
                        {myGifts.length > 0 ? myGifts.map((gift) => {
                            const typeInfo = GIFT_TYPES[gift.type] || GIFT_TYPES['POSITIVITE']; // Fallback
                            const Icon = typeInfo.icon;
                            return (
                                <div key={gift.id} className={twMerge("p-3 rounded-xl border flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all relative overflow-hidden bg-white/80", typeInfo.bg)}>
                                    <Icon className={twMerge("w-8 h-8 mb-2", typeInfo.color)} strokeWidth={1.5} />
                                    <span className={clsx("text-xs font-bold uppercase tracking-wide text-slate-700")}>{typeInfo.label}</span>
                                    <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                                        <Clock size={8} /> {new Date(gift.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            );
                        }) : (
                            <div className="col-span-full py-12 text-center text-slate-400 flex flex-col items-center">
                                <Gift size={32} className="opacity-20 mb-2" />
                                <p className="text-sm">Votre coffre est vide pour l'instant.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'messages' && (
                    <div className="space-y-3 animate-fade-in-up">
                        {myMessages.length > 0 ? myMessages.map((msg) => (
                            <div key={msg.id} className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-white shadow-sm hover:shadow-md transition-all relative group">
                                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="bg-rose-100 p-1 rounded-full">
                                        <Heart size={12} className="text-rose-500 fill-rose-500" />
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="bg-gradient-to-br from-indigo-100 to-white p-2 rounded-full shadow-inner shrink-0">
                                        <Info size={20} className="text-indigo-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1">Anonyme a écrit :</p>
                                        <p className="text-slate-700 text-sm leading-relaxed font-outfit italic select-all">"{msg.message}"</p>
                                        <p className="text-[10px] text-slate-400 mt-2 text-right">
                                            Reçu le {formatDate(msg.timestamp)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div className="py-12 text-center text-slate-400 flex flex-col items-center">
                                <MessageCircle size={32} className="opacity-20 mb-2" />
                                <p className="text-sm">Aucun mot doux pour le moment.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'tracking' && (
                    <div className="space-y-3 animate-fade-in-up">
                        {mySentPhysicalGifts.length > 0 ? mySentPhysicalGifts.map((gift) => {
                            const typeInfo = GIFT_TYPES[gift.type] || GIFT_TYPES['POSITIVITE'];
                            const Icon = typeInfo.icon;
                            const recipientUser = users.find(u => u.id === gift.recipientId);
                            return (
                                <div key={gift.id} className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-white shadow-sm hover:shadow-md transition-all">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className={twMerge("p-2 rounded-full", typeInfo.bg)}>
                                                <Icon className={twMerge("w-5 h-5", typeInfo.color)} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-700">Pour {recipientUser ? recipientUser.surname : 'Inconnu'}</p>
                                                <p className="text-xs text-slate-500 flex items-center gap-1">
                                                    <Clock size={10} /> {formatDate(gift.timestamp)}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={twMerge("px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                                gift.status === 'Livré' ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600 animate-pulse border border-blue-200"
                                            )}>
                                                {gift.status}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Tracking Timeline Simulation */}
                                    <div className="relative pt-4 pb-2 px-2">
                                        <div className="absolute left-0 top-1/2 w-full h-0.5 bg-slate-200 -z-10"></div>
                                        <div className="flex justify-between items-center text-[10px] text-slate-500 font-medium">
                                            <div className="flex flex-col items-center gap-1">
                                                <div className="w-2 h-2 rounded-full bg-blue-500 ring-2 ring-white"></div>
                                                <span>Commande</span>
                                            </div>
                                            <div className="flex flex-col items-center gap-1">
                                                <div className={twMerge("w-2 h-2 rounded-full ring-2 ring-white", gift.status !== 'En préparation' ? "bg-blue-500" : "bg-slate-300")}></div>
                                                <span>Préparation</span>
                                            </div>
                                            <div className="flex flex-col items-center gap-1">
                                                <div className={twMerge("w-2 h-2 rounded-full ring-2 ring-white", gift.status === 'Livré' ? "bg-green-500" : "bg-slate-300")}></div>
                                                <span>Livraison</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        }) : (
                            <div className="py-12 text-center text-slate-400 flex flex-col items-center">
                                <Truck size={32} className="opacity-20 mb-2" />
                                <p className="text-sm">Aucune livraison en cours.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
