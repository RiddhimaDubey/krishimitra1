import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    village: '',
    state: '',
    district: '',
  });

  const [uploads, setUploads] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedUploads = localStorage.getItem('krishimitra_uploads');
    const savedUser = localStorage.getItem('krishimitra_user');
    
    if (savedUploads) {
      setUploads(JSON.parse(savedUploads));
    }
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('krishimitra_uploads', JSON.stringify(uploads));
  }, [uploads]);

  useEffect(() => {
    localStorage.setItem('krishimitra_user', JSON.stringify(user));
  }, [user]);

  const addUpload = (upload) => {
    const newUpload = {
      ...upload,
      id: Date.now(),
      date: new Date().toISOString(),
      status: 'pending',
    };
    setUploads((prev) => [newUpload, ...prev]);
    return newUpload;
  };

  const updateUpload = (id, updates) => {
    setUploads((prev) =>
      prev.map((upload) =>
        upload.id === id ? { ...upload, ...updates } : upload
      )
    );
  };

  const setRecommendationsData = (data) => {
    setRecommendations(data);
  };

  const updateUser = (userData) => {
    setUser((prev) => ({ ...prev, ...userData }));
  };

  const value = {
    user,
    updateUser,
    uploads,
    addUpload,
    updateUpload,
    recommendations,
    setRecommendationsData,
    isLoading,
    setIsLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
