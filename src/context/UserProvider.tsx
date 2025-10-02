import React, { useState, createContext, useEffect } from 'react';

interface UserContextType {
  user: any;
  login: (userData: any) => void;
  logout: () => void;
  checkAuth: () => void;
}

export const UserContext = createContext<UserContextType | null>(null);

interface ContextProv {
  children: JSX.Element | JSX.Element[];
}

export const UserProvider: React.FC<ContextProv> = ({ children }) => {
  const [user, setUser] = useState<any>(localStorage.getItem('usuario') || false);

  const login = (userData: any) => {
    localStorage.setItem('usuario', userData);
    setUser(userData);
  };

  const logout = () => {
    setUser(false);
    localStorage.removeItem('usuario');
  };

  const checkAuth = () => {
    const usuario = localStorage.getItem('usuario');
    if (usuario) {
      login(true);
    } else {
      logout();
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <UserContext.Provider value={{ user, login, logout, checkAuth }}>
      {children}
    </UserContext.Provider>
  );
};
