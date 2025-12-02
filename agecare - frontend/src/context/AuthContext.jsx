import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const storedUser = JSON.parse(localStorage.getItem('userDetails'));
    
    if (token && storedUser) {
      setIsAuthenticated(true);
      setUserDetails(storedUser);
    }
  }, []);

  const login = (user) => {
    setIsAuthenticated(true);
    setUserDetails(user);
    localStorage.setItem('accessToken', user.accessToken);
    localStorage.setItem('userDetails', JSON.stringify(user));
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserDetails(null);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userDetails');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userDetails, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
