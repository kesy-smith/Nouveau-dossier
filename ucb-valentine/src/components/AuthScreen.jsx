import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { moderateContent } from '../utils/moderation';
import { toast } from 'sonner';
import { User, LogIn, Heart, Moon, Sun, ArrowRight, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const ZODIAC_SIGNS = [
    "Bélier", "Taureau", "Gémeaux", "Cancer",
    "Lion", "Vierge", "Balance", "Scorpion",
    "Sagittaire", "Capricorne", "Verseau", "Poissons"
];

const GIFT_CATEGORIES = [
    { id: 'cartes', label: '💌 Cartes', desc: 'Des mots pour le dire' },
    { id: 'fleurs', label: '🌹 Fleurs', desc: 'Un classique intemporel' },
    { id: 'chocolat', label: '🍫 Chocolats', desc: 'Douceur garantie' },
    { id: 'experience', label: '✨ Expériences', desc: 'Moments inoubliables' },
];

export function AuthScreen() {
    const { login, theme, toggleTheme } = useApp();
    const [step, setStep] = useState('welcome'); // 'welcome' | 'choice' | 'form'
    const [formData, setFormData] = useState({
        username: '',
        surname: '', // Will be mapped to 'Prénom' input
        gender: 'Femme',
        wish: 'Les deux', // Default, will set in choice step
        zodiac: '',
        preference: '' // Category preference
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChoice = (choice) => {
        setFormData({ ...formData, wish: choice });
        setStep('form');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.username || !formData.surname || !formData.zodiac) {
            toast.error("Veuillez remplir tous les champs obligatoires !");
            return;
        }

        setIsSubmitting(true);

        // Moderate username/surname
        try {
            // Username check (internal ID)
            const usernameCheck = await moderateContent(formData.username);
            if (!usernameCheck.isSafe) {
                toast.error(`Identifiant inapproprié: ${usernameCheck.reason}`);
                setIsSubmitting(false);
                return;
            }

            // Public name check
            const surnameCheck = await moderateContent(formData.surname);
            if (!surnameCheck.isSafe) {
                toast.error(`Prénom inapproprié: ${surnameCheck.reason}`);
                setIsSubmitting(false);
                return;
            }

            await login(formData);
        } catch (error) {
            console.error("Auth error:", error);
            toast.error("Une erreur est survenue.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh] px-6 relative">

            {/* Theme Toggle if needed on Auth Screen, but Header handles it usually. Wait, AuthScreen is inside Layout? 
          No, let's check App.jsx. AuthScreenWrapper is a Route. Layout wraps Routes. 
          So Layout > AuthScreenWrapper -> AuthScreen.
          Header is inside Layout. But AuthScreen might hide Header? 
          Layout says: !isVault && Header. So Header shows on Login. Good.
      */}

            <div className="glass dark:bg-slate-900/40 w-full max-w-sm p-8 rounded-3xl shadow-2xl border border-white/60 dark:border-white/10 animate-fade-in-up transition-colors duration-500">

                {step === 'welcome' && (
                    <div className="text-center space-y-8 py-8 animate-fade-in">
                        <div className="relative inline-block">
                            <div className="absolute inset-0 bg-rose-200 blur-xl opacity-50 rounded-full animate-pulse"></div>
                            <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-float relative z-10 mx-auto" strokeWidth={1} />
                        </div>

                        <div>
                            <h2 className="font-dancing text-4xl text-rose-600 dark:text-rose-400 font-bold mb-3 drop-shadow-sm">Bienvenue</h2>
                            <p className="text-slate-600 dark:text-slate-300 font-outfit text-lg italic">
                                "Laissez l'amour entrer dans votre vie"
                            </p>
                        </div>

                        <button
                            onClick={() => setStep('choice')}
                            className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-500/30 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 group"
                        >
                            <span>Commencer</span>
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}

                {step === 'choice' && (
                    <div className="text-center space-y-6 py-4 animate-fade-in">
                        <h2 className="font-dancing text-3xl text-slate-800 dark:text-white font-bold">Que désirez-vous ?</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">Choisissez votre intention principale pour aujourd'hui.</p>

                        <div className="grid grid-cols-1 gap-4">
                            <button
                                onClick={() => handleChoice('Donner')}
                                className="p-6 rounded-2xl bg-rose-50 dark:bg-rose-900/20 border-2 border-rose-100 dark:border-rose-800 hover:border-rose-400 dark:hover:border-rose-600 transition-all group text-left relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Heart size={64} />
                                </div>
                                <span className="text-2xl font-bold text-rose-600 dark:text-rose-400 block mb-1">Donner 🎁</span>
                                <span className="text-xs text-rose-400 dark:text-rose-300">Offrir de la joie et des surprises</span>
                            </button>

                            <button
                                onClick={() => handleChoice('Recevoir')}
                                className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border-2 border-indigo-100 dark:border-indigo-800 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all group text-left relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Sparkles size={64} />
                                </div>
                                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 block mb-1">Recevoir ✨</span>
                                <span className="text-xs text-indigo-400 dark:text-indigo-300">S'ouvrir aux attentions des autres</span>
                            </button>

                            <button
                                onClick={() => handleChoice('Les deux')}
                                className="text-xs text-slate-400 dark:text-slate-500 hover:text-rose-500 transition-colors mt-2 underline decoration-dashed"
                            >
                                Je veux les deux
                            </button>
                        </div>
                    </div>
                )}

                {step === 'form' && (
                    <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in">
                        <div className="text-center mb-6">
                            <h2 className="font-dancing text-3xl text-rose-600 dark:text-rose-400 font-bold">À propos de vous</h2>
                            <p className="text-slate-500 dark:text-slate-400 text-xs">Ces informations nous aident à personnaliser votre expérience.</p>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 ml-1">Prénom Public</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Votre prénom"
                                    className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-white/50 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-rose-400 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 font-dancing text-xl"
                                    value={formData.surname}
                                    onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 ml-1">Genre</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {['Femme', 'Homme'].map((g) => (
                                        <button
                                            key={g}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, gender: g })}
                                            className={clsx(
                                                "py-2 rounded-lg text-sm font-semibold transition-all border",
                                                formData.gender === g
                                                    ? "bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-300 border-rose-200 dark:border-rose-700"
                                                    : "bg-transparent text-slate-500 dark:text-slate-400 border-transparent hover:bg-white/30"
                                            )}
                                        >
                                            {g}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 ml-1">Signe Astrologique</label>
                                <select
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-white/50 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-rose-400 text-slate-700 dark:text-slate-200 appearance-none"
                                    value={formData.zodiac}
                                    onChange={(e) => setFormData({ ...formData, zodiac: e.target.value })}
                                >
                                    <option value="">Sélectionner...</option>
                                    {ZODIAC_SIGNS.map(sign => <option key={sign} value={sign}>{sign}</option>)}
                                </select>
                            </div>

                            {/* Optional Category Preference if 'Donner' was chosen? 
                   The user prompt said "After choosing Give/Receive, ask to select a gift type".
                   Let's add it here as optional preference.
               */}
                            {formData.wish !== 'Recevoir' && (
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 ml-1">Type de cadeau préféré à offrir</label>
                                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                        {GIFT_CATEGORIES.map(cat => (
                                            <button
                                                key={cat.id}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, preference: cat.id })}
                                                className={clsx(
                                                    "flex-shrink-0 px-3 py-1.5 rounded-full text-xs border transition-all whitespace-nowrap",
                                                    formData.preference === cat.id
                                                        ? "bg-rose-100 border-rose-200 text-rose-700 dark:bg-rose-900/40 dark:border-rose-700 dark:text-rose-300"
                                                        : "bg-white/40 border-white/40 text-slate-500 dark:bg-slate-800/40 dark:border-white/10"
                                                )}
                                            >
                                                {cat.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="pt-2 border-t border-white/20 dark:border-white/10 mt-4">
                                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1 ml-1">Identifiant Secret (Pour connexion)</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Pseudo secret"
                                    className="w-full px-4 py-2 rounded-xl bg-slate-100/50 dark:bg-slate-900/30 border border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400 text-slate-600 dark:text-slate-400 text-sm"
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-rose-500 hover:bg-rose-600 active:scale-[0.98] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-rose-500/30 transition-all transform flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <span className="animate-pulse">Vérification...</span>
                            ) : (
                                <>
                                    <span>Entrer dans UCB Valentine</span>
                                    <Heart className="w-4 h-4 fill-white" />
                                </>
                            )}
                        </button>
                    </form>
                )}

            </div>
        </div>
    );
}
