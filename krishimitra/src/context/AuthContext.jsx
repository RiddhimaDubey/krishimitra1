import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { login as apiLogin, signup as apiSignup } from '../api/auth.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);
  const sessionIdRef = useRef(null);
  const heartbeatIntervalRef = useRef(null);

  const sendHeartbeat = useCallback(async () => {
    const sessionId = sessionIdRef.current;
    if (!sessionId) return;
    
    try {
      const token = localStorage.getItem('krishimitra_token');
      const res = await fetch('/api/auth/heartbeat', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ sessionId }),
      });
      const data = await res.json();
      if (!data.success && data.message === 'Session expired') {
        handleSessionExpired();
      }
    } catch (error) {
      console.error('Heartbeat failed:', error);
    }
  }, []);

  const handleSessionExpired = useCallback(() => {
    setSessionExpired(true);
    setUser(null);
    sessionIdRef.current = null;
    localStorage.removeItem('krishimitra_user');
    localStorage.removeItem('krishimitra_token');
    localStorage.removeItem('krishimitra_session');
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
    }
  }, []);

  const startHeartbeat = useCallback(() => {
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
    }
    heartbeatIntervalRef.current = setInterval(sendHeartbeat, 2 * 60 * 1000);
  }, [sendHeartbeat]);

  useEffect(() => {
    const savedUser = localStorage.getItem('krishimitra_user');
    const savedSessionId = localStorage.getItem('krishimitra_session');
    
    if (savedUser && savedSessionId) {
      setUser(JSON.parse(savedUser));
      sessionIdRef.current = savedSessionId;
      startHeartbeat();
    }
    setIsLoading(false);

    return () => {
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current);
      }
    };
  }, [startHeartbeat]);

  const clearSessionExpired = () => {
    setSessionExpired(false);
  };

  const login = async (credentials) => {
    try {
      const data = await apiLogin({ email: credentials.email, password: credentials.password });
      const userData = data?.user;
      const token = data?.token;
      const sessionId = data?.sessionId;
      
      if (token) localStorage.setItem('krishimitra_token', token);
      if (userData) {
        setUser(userData);
        localStorage.setItem('krishimitra_user', JSON.stringify(userData));
      }
      if (sessionId) {
        sessionIdRef.current = sessionId;
        localStorage.setItem('krishimitra_session', sessionId);
        startHeartbeat();
      }
      setSessionExpired(false);
      return data;
    } catch (e) {
      console.error('Login failed', e);
      throw e;
    }
  };

  const signup = async (payload) => {
    try {
      const data = await apiSignup({
        email: payload.email,
        password: payload.password,
        name: payload.name,
        village: payload.village,
        phone: payload.phone,
      });
      const userData = data?.user;
      const token = data?.token;
      const sessionId = data?.sessionId;
      
      if (token) localStorage.setItem('krishimitra_token', token);
      if (userData) {
        setUser(userData);
        localStorage.setItem('krishimitra_user', JSON.stringify(userData));
      }
      if (sessionId) {
        sessionIdRef.current = sessionId;
        localStorage.setItem('krishimitra_session', sessionId);
        startHeartbeat();
      }
      setSessionExpired(false);
      return data;
    } catch (e) {
      console.error('Signup failed', e);
      throw e;
    }
  };

  const logout = async () => {
    try {
      const token = localStorage.getItem('krishimitra_token');
      const sessionId = sessionIdRef.current;
      
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ sessionId }),
        });
      }
    } catch (error) {
      console.error('Logout failed:', error);
    }
    
    setUser(null);
    sessionIdRef.current = null;
    localStorage.removeItem('krishimitra_user');
    localStorage.removeItem('krishimitra_token');
    localStorage.removeItem('krishimitra_session');
    
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      signup, 
      logout, 
      isLoading, 
      sessionExpired,
      clearSessionExpired
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
