import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AUTH_KEY = 'isLoggedIn';

export const useAuth = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem(AUTH_KEY) === 'true';
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(localStorage.getItem(AUTH_KEY) === 'true');
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const login = (user: string, pass: string): boolean => {
    // In a real app, this would be an API call.
    // For this demo, we use hardcoded credentials.
    if (user === 'admin' && pass === 'password') {
      localStorage.setItem(AUTH_KEY, 'true');
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
    navigate('/admin/login');
  };

  return { isAuthenticated, login, logout };
};
