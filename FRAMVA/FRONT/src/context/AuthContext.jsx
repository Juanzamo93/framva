import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

const API_URL = 'http://localhost:3000/api';

const mapUserRole = (backendRole) => {
  if (backendRole === 'GESTOR') return 'admin';
  if (backendRole === 'CLIENTE') return 'customer';
  if (backendRole === 'AUDITOR') return 'auditor';
  return backendRole?.toLowerCase() || 'customer';
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const savedUser = localStorage.getItem('framva_user');
      if (savedUser) {
        try {
          const parsed = JSON.parse(savedUser);
          // Verificar contra el backend /api/auth/me
          const response = await fetch(`${API_URL}/auth/me`, {
            headers: {
              'Authorization': `Bearer ${parsed.token}`
            }
          });
          if (response.ok) {
            setCurrentUser(parsed);
          } else {
            localStorage.removeItem('framva_user');
            setCurrentUser(null);
          }
        } catch (error) {
          localStorage.removeItem('framva_user');
          setCurrentUser(null);
        }
      }
      setLoading(false);
    };

    checkSession();
  }, []);

  const login = async (username, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nombre_usuario: username,
        contrasenia: password
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Credenciales inválidas.');
    }

    const data = await response.json();
    const mappedUser = {
      id: data.usuario.id_usuario,
      username: data.usuario.nombre_usuario,
      name: data.usuario.nombre_usuario,
      email: data.usuario.nombre_usuario + '@framva.com',
      role: mapUserRole(data.usuario.rol),
      token: data.token
    };

    localStorage.setItem('framva_user', JSON.stringify(mappedUser));
    setCurrentUser(mappedUser);
    return mappedUser;
  };

  const logout = () => {
    localStorage.removeItem('framva_user');
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, loading, API_URL }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
