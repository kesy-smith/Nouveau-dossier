import React from 'react';
import { Modal } from './ui/Modal';
import { Heart, Gift, MessageCircle, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';

export function HelpModal({ isOpen, onClose }) {
    const steps = [
        {
            icon: UserCheck,
            title: "1. Créez votre profil",
            desc: "Choisissez un pseudo secret (pour vous connecter) et votre prénom public."
        },
        {
            icon: Sparkles,
            title: "2. Choisissez votre intention",
            desc: "Indiquez si vous souhaitez donner un peu d'amour, en recevoir, ou les deux !"
        },
        {
            icon: Gift,
            title: "3. Envoyez des cadeaux",
            desc: "Offrez des roses, des chocolats ou des poèmes virtuels à vos camarades."
        },
        {
            icon: MessageCircle,
            title: "4. Mots Doux Secrets",
            desc: "Envoyez des messages anonymes. Notre IA veille à ce que tout reste bienveillant."
        },
        {
            icon: ShieldCheck,
            title: "5. Sécurité & Anonymat",
            desc: "Votre identité réelle (pseudo) reste secrète. Seul votre prénom est visible."
        }
    ];

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Comment ça marche ?">
            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-rose-200 dark:scrollbar-thumb-rose-800">
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 italic mb-4">
                    Bienvenue sur UCB Valentine, votre espace de bienveillance pour célébrer l'amitié et l'amour.
                </p>

                <div className="space-y-4">
                    {steps.map((step, index) => (
                        <div key={index} className="flex gap-4 items-start p-3 rounded-xl bg-rose-50/50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800/30">
                            <div className="bg-white dark:bg-slate-800 p-2 rounded-full shadow-sm shrink-0 text-rose-500 dark:text-rose-400">
                                <step.icon size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-rose-100 text-sm mb-1">{step.title}</h4>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center pt-4 border-t border-slate-100 dark:border-white/5">
                    <p className="font-dancing text-xl text-rose-600 dark:text-rose-400 font-bold">Amusez-vous bien ! ❤️</p>
                </div>
            </div>
        </Modal>
    );
}
