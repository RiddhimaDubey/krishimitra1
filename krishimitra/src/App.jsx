import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Home from './pages/Home'
import Upload from './pages/Upload'
import Dashboard from './pages/Dashboard'
import ROICalculatorPage from './pages/ROICalculatorPage'
import Fertilizer from './pages/Fertilizer'
import Auth from './pages/Auth'
import InnovativeFarmingPage from './pages/InnovativeFarmingPage'
import WeatherPage from './pages/WeatherPage'
import './App.css'

const ProtectedRoute = ({ children }) => {
  const { user, isLoading, sessionExpired, clearSessionExpired } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (sessionExpired) {
    clearSessionExpired();
    return <Navigate to="/login" replace state={{ expired: true }} />;
  }

  return children;
};

const PublicRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={
        <PublicRoute>
          <Auth />
        </PublicRoute>
      } />
      <Route path="/" element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      } />
      <Route path="/upload" element={
        <ProtectedRoute>
          <Upload />
        </ProtectedRoute>
      } />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/roi-calculator" element={
        <ProtectedRoute>
          <ROICalculatorPage />
        </ProtectedRoute>
      } />
      <Route path="/fertilizer" element={
        <ProtectedRoute>
          <Fertilizer />
        </ProtectedRoute>
      } />
      <Route path="/innovative-farming" element={
        <ProtectedRoute>
          <InnovativeFarmingPage />
        </ProtectedRoute>
      } />
      <Route path="/weather" element={
        <ProtectedRoute>
          <WeatherPage />
        </ProtectedRoute>
      } />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <div className="app">
        <AppRoutes />
      </div>
    </AuthProvider>
  )
}

export default App
