'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('demo_user');
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const login = async ({ email, password }) => {
    const dummy = { email, name: email.split('@')[0] || 'Kullanıcı' };
    localStorage.setItem('demo_user', JSON.stringify(dummy));
    setUser(dummy);
    return true;
  };

  const register = async ({ name, email }) => {
    const dummy = { email, name: name || email.split('@')[0] };
    localStorage.setItem('demo_user', JSON.stringify(dummy));
    setUser(dummy);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('demo_user');
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
