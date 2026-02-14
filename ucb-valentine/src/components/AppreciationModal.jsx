import React, { useState } from 'react';
import { Modal } from './ui/Modal';
import { useApp } from '../context/AppContext';
import { moderateContent } from '../utils/moderation';
import { toast } from 'sonner';
import { Send, Sparkles, Wand2, Mail } from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Re-init Gemini for generation here or export from utils?
// Better to add a helper in utils/moderation.js but let's keep it simple or expand moderation.js.
// Actually, let's just use the API key from env here directly for generation.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(API_KEY);

export function AppreciationModal({ isOpen, onClose, recipient }) {
    const { sendMessage, currentUser } = useApp();
    const [message, setMessage] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    if (!recipient) return null;

    const handleGenerate = async () => {
        if (!API_KEY) {
            toast.error("Clé API manquante pour l'IA.");
            return;
        }

        setIsGenerating(true);
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });

            const prompt = `
        Rédige un message court, bienveillant et anonyme pour la St Valentin universitaire.
        Destinataire: ${recipient.surname} (${recipient.zodiac || 'Inconnu'}).
        Expéditeur: ${currentUser.zodiac || 'Inconnu'} (reste anonyme dans le texte).
        Ton: Amical, mystérieux, poétique ou drôle.
        Maximum 2 phrases.
        Ne signe pas.
        Langue: Français.
      `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            setMessage(text.trim());
            toast.success("Message généré !");
        } catch (error) {
            console.error("Gen error", error);
            toast.error("Impossible de générer un message.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSend = async () => {
        if (!message.trim()) {
            toast.error("Votre message est vide !");
            return;
        }

        setIsSending(true);

        try {
            const moderation = await moderateContent(message);

            if (!moderation.isSafe) {
                toast.error(`Message refusé: ${moderation.reason}`);
                setIsSending(false);
                return;
            }

            sendMessage({ recipientId: recipient.id, message });
            setMessage('');
            onClose();
            toast.success("Message envoyé avec succès !");
        } catch (error) {
            console.error("Error sending message:", error);
            toast.error("Erreur lors de l'envoi.");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Un mot doux pour ${recipient.surname}`}>
            <div className="space-y-4">
                <div className="relative">
                    <textarea
                        className="w-full h-32 p-4 rounded-xl bg-rose-50/50 dark:bg-slate-800/50 border border-rose-100 dark:border-rose-900 focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none font-outfit text-slate-700 dark:text-slate-200 placeholder:text-rose-300 dark:placeholder:text-rose-700/50 transition-all shadow-inner"
                        placeholder="Écrivez quelque chose de gentil et secret..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        disabled={isSending || isGenerating}
                    />
                    <button
                        onClick={handleGenerate}
                        draggable="false"
                        disabled={isGenerating}
                        className="absolute bottom-3 right-3 p-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 rounded-full hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors shadow-sm"
                        title="Générer avec l'IA (Compatibilité)"
                    >
                        {isGenerating ? <Sparkles className="animate-spin w-4 h-4" /> : <Wand2 className="w-4 h-4" />}
                    </button>
                </div>

                <button
                    onClick={handleSend}
                    disabled={isSending || isGenerating || !message.trim()}
                    className="w-full bg-rose-500 hover:bg-rose-600 active:scale-[0.98] text-white font-bold py-3 rounded-xl shadow-lg shadow-rose-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                    {isSending ? (
                        <span className="animate-pulse">Vérification du contenu...</span>
                    ) : (
                        <>
                            <span>Envoyer secrètement</span>
                            <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>

                <button
                    onClick={() => {
                        const subject = encodeURIComponent("Un poème pour toi 🌹 - UCB Valentine");
                        const body = encodeURIComponent(message + "\n\n(Envoyé via UCB Valentine)");
                        window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
                    }}
                    disabled={!message.trim()}
                    className="w-full bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3 rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    <span>Envoyer par Email</span>
                    <Mail size={18} />
                </button>

                <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 italic">
                    Votre message sera anonyme et modéré par notre IA de l'Amour.
                </p>
            </div>
        </Modal>
    );
}
