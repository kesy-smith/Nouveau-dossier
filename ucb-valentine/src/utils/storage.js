const STORAGE_KEYS = {
    USER: 'ucb_valentine_user',
    USERS: 'ucb_valentine_users',
    GIFTS: 'ucb_valentine_gifts',
    MESSAGES: 'ucb_valentine_messages',
};

// Initial state helpers
const getInitial = (key, defaultValue) => {
    const stored = localStorage.getItem(key);
    try {
        return stored ? JSON.parse(stored) : defaultValue;
    } catch (e) {
        console.error('Storage parse error:', key, e);
        return defaultValue;
    }
};

export const storage = {
    getUser: () => getInitial(STORAGE_KEYS.USER, null),
    setUser: (user) => localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user)),
    clearUser: () => localStorage.removeItem(STORAGE_KEYS.USER),

    getUsers: () => getInitial(STORAGE_KEYS.USERS, []),
    addUser: (user) => {
        const users = getInitial(STORAGE_KEYS.USERS, []);
        // Check uniqueness (username) - handled before calling this, but safe to verify?
        if (users.find(u => u.username === user.username)) {
            throw new Error("Username already taken");
        }
        const newUsers = [...users, user];
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(newUsers));
        return newUsers;
    },

    getGifts: () => getInitial(STORAGE_KEYS.GIFTS, []),
    addGift: (gift) => {
        const gifts = getInitial(STORAGE_KEYS.GIFTS, []);
        const newGifts = [...gifts, gift];
        localStorage.setItem(STORAGE_KEYS.GIFTS, JSON.stringify(newGifts));
        return newGifts;
    },

    getMessages: () => getInitial(STORAGE_KEYS.MESSAGES, []),
    addMessage: (msg) => {
        const messages = getInitial(STORAGE_KEYS.MESSAGES, []);
        const newMessages = [...messages, msg];
        localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(newMessages));
        return newMessages;
    },
};
