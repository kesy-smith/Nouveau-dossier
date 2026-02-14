import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { toast } from 'sonner';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [gifts, setGifts] = useState([]);
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [theme, setTheme] = useState('light');

    // Load initial data
    useEffect(() => {
        const loadData = () => {
            try {
                const storedUser = storage.getUser();
                const storedUsers = storage.getUsers();
                const storedGifts = storage.getGifts();
                const storedMessages = storage.getMessages();
                const storedTheme = localStorage.getItem('ucb_valentine_theme') || 'light';

                if (storedUser) setCurrentUser(storedUser);
                setUsers(storedUsers || []);
                setGifts(storedGifts || []);
                setMessages(storedMessages || []);
                setTheme(storedTheme);
            } catch (error) {
                console.error("Failed to load data", error);
                toast.error("Erreur de chargement des données");
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    // Theme Handling
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('ucb_valentine_theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const login = (userData) => {
        // Check if username exists in users list
        const existingUser = users.find(u => u.username.toLowerCase() === userData.username.toLowerCase());

        if (existingUser) {
            // Update existing user with new info if changed (e.g. surname)
            // Spec says "Username must be unique" but maybe they want to correct their surname?
            // Let's update other fields.
            const updatedUser = { ...existingUser, ...userData }; // Update zodiac, wish, etc.

            const newUsersList = users.map(u => u.id === existingUser.id ? updatedUser : u);

            storage.setUser(updatedUser);
            setCurrentUser(updatedUser);
            setUsers(newUsersList);
            localStorage.setItem('ucb_valentine_users', JSON.stringify(newUsersList));

            toast.success(`Bienvenue de retour, ${updatedUser.surname} !`);
        } else {
            // Register new
            const newUserId = crypto.randomUUID();
            const newUser = {
                ...userData,
                id: newUserId,
                createdAt: new Date().toISOString(),
                avatarSeed: newUserId
            };

            try {
                const updatedUsers = [...users, newUser];
                storage.setUser(newUser);
                localStorage.setItem('ucb_valentine_users', JSON.stringify(updatedUsers));
                setUsers(updatedUsers);
                setCurrentUser(newUser);
                toast.success(`Bienvenue, ${newUser.surname} !`);
            } catch (e) {
                toast.error("Erreur lors de l'inscription");
            }
        }
    };

    const logout = () => {
        storage.clearUser();
        setCurrentUser(null);
        toast.info("À bientôt !");
    };

    const sendGift = ({ recipientId, type, isPhysical = false }) => {
        if (!currentUser) return;

        const newGift = {
            id: crypto.randomUUID(),
            senderId: currentUser.id,
            recipientId,
            type,
            isPhysical,
            status: isPhysical ? 'En préparation' : 'Envoyé',
            timestamp: new Date().toISOString()
        };

        const updatedGifts = [...gifts, newGift];
        setGifts(updatedGifts);
        localStorage.setItem('ucb_valentine_gifts', JSON.stringify(updatedGifts));
        toast.success(isPhysical ? "Demande de livraison envoyée !" : "Cadeau virtuel envoyé !");
    };

    const sendMessage = ({ recipientId, message }) => {
        if (!currentUser) return;

        const newMessage = {
            id: crypto.randomUUID(),
            senderId: currentUser.id,
            recipientId,
            message,
            timestamp: new Date().toISOString()
        };

        const updatedMessages = [...messages, newMessage];
        setMessages(updatedMessages);
        localStorage.setItem('ucb_valentine_messages', JSON.stringify(updatedMessages));
        toast.success("Message secret envoyé !");
    };

    const value = {
        currentUser,
        users,
        gifts,
        messages,
        isLoading,
        theme,
        toggleTheme,
        login,
        logout,
        sendGift,
        sendMessage
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error("useApp must be used within AppProvider");
    return context;
};
