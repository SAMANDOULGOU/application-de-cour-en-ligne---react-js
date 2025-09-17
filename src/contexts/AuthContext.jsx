import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulation de la vérification de l'authentification au chargement
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    setIsLoading(true);
    
    // Simulation d'une API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Validation simple pour la démo
        if (email && password.length >= 6) {
          const userData = {
            id: 1,
            email: email,
            name: email.split('@')[0],
            avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=1976d2&color=fff`
          };
          
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
          setIsLoading(false);
          resolve(userData);
        } else {
          setIsLoading(false);
          reject(new Error('Email ou mot de passe invalide'));
        }
      }, 1000);
    });
  };

  // const register = async (email, password, confirmPassword) => {
  //   setIsLoading(true);
    
  //   return new Promise((resolve, reject) => {
  //     setTimeout(() => {
  //       if (password !== confirmPassword) {
  //         setIsLoading(false);
  //         reject(new Error('Les mots de passe ne correspondent pas'));
  //         return;
  //       }
        
  //       if (email && password.length >= 6) {
  //         const userData = {
  //           id: Date.now(),
  //           email: email,
  //           name: email.split('@')[0],
  //           avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=1976d2&color=fff`
  //         };
          
  //         setUser(userData);
  //         localStorage.setItem('user', JSON.stringify(userData));
  //         setIsLoading(false);
  //         resolve(userData);
  //       } else {
  //         setIsLoading(false);
  //         reject(new Error('Données invalides'));
  //       }
  //     }, 1000);
  //   });
  // };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    isLoading,
    setUser,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

