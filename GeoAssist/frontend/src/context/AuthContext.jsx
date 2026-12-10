import { createContext, useContext, useState } from 'react';
import api from '../services/api';


const AuthContext = createContext (null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;  
  });
  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });

    const token = data.token || data.accessToken || data.data?.token;
    const userData = data.user || data.data?.user || { email };

    if (token) {
      localStorage.setItem('token', token);
    }
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);

    return userData;
  };
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}