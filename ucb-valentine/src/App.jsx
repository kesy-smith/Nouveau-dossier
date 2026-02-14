import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { AuthScreen } from './components/AuthScreen';
import { Home } from './pages/Home';
import { Vault } from './pages/Vault';
import { Toaster } from 'sonner';

function ProtectedRoute({ children }) {
    const { currentUser, isLoading } = useApp();
    const location = useLocation();

    if (isLoading) return <div className="flex items-center justify-center min-h-screen bg-rose-50"><div className="w-8 h-8 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div></div>;

    if (!currentUser) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children; // Layout is wrapped in AppContent
}

function AppContent() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/login" element={<AuthScreenWrapper />} />
                    <Route path="/home" element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    } />
                    <Route path="/vault" element={
                        <ProtectedRoute>
                            <Vault />
                        </ProtectedRoute>
                    } />
                    <Route path="/" element={<Navigate to="/home" replace />} />
                </Routes>
            </Layout>
            <Toaster position="top-center" richColors theme="light" />
        </Router>
    );
}

// Wrapper to redirect if already logged in
function AuthScreenWrapper() {
    const { currentUser } = useApp();
    if (currentUser) return <Navigate to="/home" replace />;
    return <AuthScreen />;
}

export default function App() {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
}
