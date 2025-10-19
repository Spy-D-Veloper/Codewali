import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { GameProvider } from './contexts/GameContext';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import SetupCheck from './components/SetupCheck';
import LoadingSpinner from './components/LoadingSpinner';

// Lazy-load pages to reduce initial bundle and avoid blank white screen during loads
const Home = lazy(() => import('./pages/Home'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const Level1 = lazy(() => import('./pages/games/Level1'));
const Level2 = lazy(() => import('./pages/games/Level2'));
const Level3 = lazy(() => import('./pages/games/Level3'));
const Level4 = lazy(() => import('./pages/games/Level4'));
const Level5 = lazy(() => import('./pages/games/Level5'));
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <SetupCheck />
      <AuthProvider>
        <GameProvider>
          <Router>
          <div className="min-h-screen bg-background">
            <Suspense fallback={<LoadingSpinner message="Loading Codewali Quest..." />}> 
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/leaderboard" 
                element={
                  <ProtectedRoute>
                    <Leaderboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/level/1" 
                element={
                  <ProtectedRoute>
                    <Level1 />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/level/2" 
                element={
                  <ProtectedRoute>
                    <Level2 />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/level/3" 
                element={
                  <ProtectedRoute>
                    <Level3 />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/level/4" 
                element={
                  <ProtectedRoute>
                    <Level4 />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/level/5" 
                element={
                  <ProtectedRoute>
                    <Level5 />
                  </ProtectedRoute>
                } 
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            </Suspense>
            <Toaster 
              position="top-center"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#4A148C',
                  color: '#fff',
                  border: '2px solid #FFB300',
                },
              }}
            />
          </div>
        </Router>
      </GameProvider>
    </AuthProvider>
  </ErrorBoundary>
  );
}

export default App;
