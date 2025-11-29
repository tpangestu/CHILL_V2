import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import bcrypt from 'bcryptjs';
import { getAllUsers, registerUser as apiRegister } from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  // Load user dari localStorage saat pertama kali
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        console.error('Error parsing user data:', err);
        localStorage.removeItem('user');
      }
    }
    setIsInitialized(true);
  }, []);

  // Fungsi login dengan exact match dan password hashing
  const login = async (email, password) => {
    setError('');
    setLoading(true);

    try {
      // Get semua users (karena MockAPI tidak support exact match query)
      const response = await getAllUsers();

      if (response.data && response.data.length > 0) {
        // Cari user dengan EXACT email match
        const foundUser = response.data.find(user => user.email === email);

        if (!foundUser) {
          setError('Email atau password salah!');
          return { success: false, error: 'Email atau password salah!' };
        }

        // Verify password dengan bcrypt
        const isPasswordValid = await bcrypt.compare(password, foundUser.password);

        if (!isPasswordValid) {
          setError('Email atau password salah!');
          return { success: false, error: 'Email atau password salah!' };
        }

        // Login berhasil
        const userData = { ...foundUser };
        // Jangan simpan password di localStorage
        delete userData.password;

        // Simpan ke localStorage
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('isAuthenticated', 'true');

        // Update state
        setUser(userData);

        return { success: true, user: userData };
      } else {
        setError('Email atau password salah!');
        return { success: false, error: 'Email atau password salah!' };
      }
    } catch (err) {
      console.error('Login error:', err);
      const errorMessage = 'Login gagal. Silakan coba lagi.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fungsi register dengan password hashing
  const register = async (userData) => {
    setError('');
    setLoading(true);

    try {
      // Check apakah email sudah terdaftar
      const existingUsers = await getAllUsers();
      const emailExists = existingUsers.data.some(user => user.email === userData.email);

      if (emailExists) {
        setError('Email sudah terdaftar!');
        return { success: false, error: 'Email sudah terdaftar!' };
      }

      // Hash password sebelum dikirim ke API
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);

      // Buat user data dengan hashed password
      const userDataWithHashedPassword = {
        ...userData,
        password: hashedPassword,
      };

      await apiRegister(userDataWithHashedPassword);
      return { success: true };
    } catch (err) {
      console.error('Registration error:', err);
      const errorMessage = err.response?.data?.message || 'Registrasi gagal. Silakan coba lagi.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fungsi logout
  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    setUser(null);
    navigate('/');
  };

  // Check apakah user sudah login
  const isAuthenticated = () => {
    return !!user || localStorage.getItem('isAuthenticated') === 'true';
  };

  const value = {
    user,
    loading,
    error,
    isInitialized,
    login,
    register,
    logout,
    isAuthenticated,
    setError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
