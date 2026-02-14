import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserCard } from '../components/UserCard';
import { GiftModal } from '../components/GiftModal';
import { AppreciationModal } from '../components/AppreciationModal';
import { Search, Heart } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Home() {
    const { users, currentUser } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [activeModal, setActiveModal] = useState(null); // 'gift' | 'message' | null

    // Filter users: exclude current user, match search
    const filteredUsers = users.filter(user =>
        user.id !== currentUser?.id &&
        (user.surname.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.username.toLowerCase().includes(searchTerm.toLowerCase())) // Maybe search by username if they know? Or usually just surname.
    );
    // Wait, username is secret/internal. Should I allow search by username? 
    // "Username is never publicly shown". Probably shouldn't search by it strictly, but if they know it... 
    // Better to search only by Surname to respect privacy.
    // I'll stick to Surname search.

    const displayUsers = users.filter(user =>
        user.id !== currentUser?.id &&
        user.surname.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleGiftClick = (user) => {
        setSelectedUser(user);
        setActiveModal('gift');
    };

    const handleMessageClick = (user) => {
        setSelectedUser(user);
        setActiveModal('message');
    };

    const closeModals = () => {
        setActiveModal(null);
        setSelectedUser(null);
    };

    return (
        <div className="pb-20 pt-4">
            <div className="mb-6 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-rose-300" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-rose-100 rounded-xl leading-5 bg-white/60 placeholder-rose-300 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-300 sm:text-sm transition-all shadow-sm text-slate-700"
                    placeholder="Rechercher un étudiant..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayUsers.length > 0 ? (
                    displayUsers.map(user => (
                        <UserCard
                            key={user.id}
                            user={user}
                            onGift={handleGiftClick}
                            onMessage={handleMessageClick}
                        />
                    ))
                ) : (
                    <div className="text-center py-12">
                        <div className="bg-white/30 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 animate-pulse">
                            <Heart className="text-rose-300 w-8 h-8" />
                        </div>
                        <p className="text-slate-500 font-outfit">Aucun cœur trouvé...</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            {selectedUser && (
                <>
                    <GiftModal
                        isOpen={activeModal === 'gift'}
                        onClose={closeModals}
                        recipient={selectedUser}
                    />
                    <AppreciationModal
                        isOpen={activeModal === 'message'}
                        onClose={closeModals}
                        recipient={selectedUser}
                    />
                </>
            )}
        </div>
    );
}
