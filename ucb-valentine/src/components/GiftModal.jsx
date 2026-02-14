import React, { useState } from 'react';
import { Modal } from './ui/Modal';
import { useApp } from '../context/AppContext';
import { Flower2, Gift, Mail, Heart, Music2, Coffee, Sun } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const GIFT_TYPES = [
    { id: 'ROSE', label: 'Rose', icon: Flower2, color: 'text-rose-500', bg: 'bg-rose-100', borderColor: 'border-rose-200' },
    { id: 'CHOCOLAT', label: 'Chocolat', icon: Gift, color: 'text-amber-700', bg: 'bg-amber-100', borderColor: 'border-amber-200' },
    { id: 'LETTRE', label: 'Lettre', icon: Mail, color: 'text-stone-600', bg: 'bg-stone-100', borderColor: 'border-stone-200' },
    { id: 'POEME', label: 'Poème', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-100', borderColor: 'border-pink-200' },
    { id: 'CHANSON', label: 'Chanson', icon: Music2, color: 'text-violet-500', bg: 'bg-violet-100', borderColor: 'border-violet-200' },
    { id: 'CAFE', label: 'Café', icon: Coffee, color: 'text-amber-900', bg: 'bg-orange-100', borderColor: 'border-orange-200' },
];

export function GiftModal({ isOpen, onClose, recipient }) {
    const { sendGift } = useApp();
    const [isPhysical, setIsPhysical] = useState(false);
    const [step, setStep] = useState('selection'); // 'selection' | 'payment'
    const [paymentProvider, setPaymentProvider] = useState(null); // 'AIRTEL' | 'ORANGE' | 'VODACOM'
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    if (!recipient) return null;

    const handleGiftSelect = (type) => {
        if (isPhysical) {
            setStep('payment');
            // Store selected type in a temp state or just pass it through if possible. 
            // Better to use state for selectedGiftType if we have steps.
            // But verify if I can just pass it. 
            // Wait, I need to know WHICH gift was selected to send it later.
            // So I need state: selectedGiftType.
            setSelectedGiftType(type);
        } else {
            sendGift({ recipientId: recipient.id, type, isPhysical: false });
            resetModal();
        }
    };

    const [selectedGiftType, setSelectedGiftType] = useState(null);

    const resetModal = () => {
        setIsPhysical(false);
        setStep('selection');
        setPaymentProvider(null);
        setPhoneNumber('');
        setIsProcessing(false);
        setSelectedGiftType(null);
        onClose();
    };

    const handlePayment = () => {
        if (!paymentProvider || !phoneNumber) {
            // toast.error("Veuillez remplir les informations de paiement"); // Assuming toast is available
            alert("Veuillez remplir les informations de paiement");
            return;
        }

        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            sendGift({
                recipientId: recipient.id,
                type: selectedGiftType,
                isPhysical: true,
                paymentMethod: paymentProvider,
                phoneNumber: phoneNumber
            });
            setIsProcessing(false);
            resetModal();
        }, 2000);
    };

    return (
        <Modal isOpen={isOpen} onClose={resetModal} title={step === 'payment' ? "Paiement Mobile Money" : `Un cadeau pour ${recipient.surname}`}>
            {step === 'selection' ? (
                <div className="space-y-4">
                    <div className="flex items-center justify-between bg-rose-50 dark:bg-slate-800 p-3 rounded-lg border border-rose-100 dark:border-slate-700">
                        <div className="flex items-center gap-2">
                            <div className={twMerge("w-10 h-6 rounded-full p-1 transition-colors cursor-pointer", isPhysical ? "bg-rose-500" : "bg-slate-300")} onClick={() => setIsPhysical(!isPhysical)}>
                                <div className={twMerge("bg-white w-4 h-4 rounded-full shadow-sm transition-transform", isPhysical ? "translate-x-4" : "translate-x-0")} />
                            </div>
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Livraison Physique 🚚</span>
                        </div>
                        {isPhysical && <span className="text-xs text-rose-500 font-semibold animate-pulse">Livreur prêt !</span>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {GIFT_TYPES.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => handleGiftSelect(type.id)}
                                className={twMerge(
                                    "flex flex-col items-center justify-center p-4 rounded-xl transition-all border hover:scale-105 active:scale-95 relative overflow-hidden",
                                    type.bg,
                                    type.borderColor
                                )}
                            >
                                {isPhysical && (
                                    <div className="absolute top-1 right-1 bg-white/80 rounded-full p-0.5">
                                        <span className="text-[10px]">📦</span>
                                    </div>
                                )}
                                <type.icon className={twMerge("w-8 h-8 mb-2", type.color)} strokeWidth={1.5} />
                                <span className={twMerge("text-sm font-semibold", type.color)}>{type.label}</span>
                            </button>
                        ))}
                    </div>

                    {isPhysical && (
                        <p className="text-xs text-slate-500 text-center italic">
                            Livraison uniquement sur le campus via Mobile Money (RDC).
                        </p>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="text-center mb-4">
                        <p className="text-sm text-slate-600 dark:text-slate-300">Sélectionnez votre moyen de paiement</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        <button
                            onClick={() => setPaymentProvider('AIRTEL')}
                            className={twMerge("p-3 rounded-xl border flex flex-col items-center gap-2 transition-all", paymentProvider === 'AIRTEL' ? "border-red-500 bg-red-50 text-red-600 ring-2 ring-red-200" : "border-slate-200 hover:bg-slate-50")}
                        >
                            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xs">A</div>
                            <span className="text-xs font-bold">Airtel</span>
                        </button>
                        <button
                            onClick={() => setPaymentProvider('ORANGE')}
                            className={twMerge("p-3 rounded-xl border flex flex-col items-center gap-2 transition-all", paymentProvider === 'ORANGE' ? "border-orange-500 bg-orange-50 text-orange-600 ring-2 ring-orange-200" : "border-slate-200 hover:bg-slate-50")}
                        >
                            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs">O</div>
                            <span className="text-xs font-bold">Orange</span>
                        </button>
                        <button
                            onClick={() => setPaymentProvider('VODACOM')}
                            className={twMerge("p-3 rounded-xl border flex flex-col items-center gap-2 transition-all", paymentProvider === 'VODACOM' ? "border-red-600 bg-red-50 text-red-700 ring-2 ring-red-200" : "border-slate-200 hover:bg-slate-50")}
                        >
                            <div className="w-8 h-8 bg-white border-2 border-red-600 rounded-full flex items-center justify-center text-red-600 font-bold text-xs">V</div>
                            <span className="text-xs font-bold">M-Pesa</span>
                        </button>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-600 ml-1">Numéro de téléphone</label>
                        <input
                            type="tel"
                            placeholder="ex: 099..."
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full p-3 rounded-xl border border-rose-200 bg-rose-50/50 focus:outline-none focus:ring-2 focus:ring-rose-300"
                        />
                    </div>

                    <div className="pt-2 flex gap-3">
                        <button onClick={() => setStep('selection')} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50">
                            Retour
                        </button>
                        <button
                            onClick={handlePayment}
                            disabled={!paymentProvider || !phoneNumber || isProcessing}
                            className="flex-[2] py-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isProcessing ? "Traitement..." : "Payer et Envoyer"}
                        </button>
                    </div>
                </div>
            )}
        </Modal>
    );
}
