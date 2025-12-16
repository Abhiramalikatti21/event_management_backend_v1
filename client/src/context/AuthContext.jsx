import { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // 1. Load user IMMEDIATELY (Lazy Initialization)
    // This prevents the "Role: None" flash when you refresh the page
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    // 2. Login function
    const login = (userData) => {
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    // 3. Logout function
    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
        // Optional: specific redirect can be handled in the component calling logout
        window.location.href = '/login'; 
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;