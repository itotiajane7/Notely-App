import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Component imports
import Header from "./components/ui/header";
import Footer from "./components/ui/footer";
import Landing from "./pages/landing";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/Dashboard";
import NewEntry from "./pages/NewEntry";
import EntryDetail from "./pages/EntryDetail";
import EditEntry from "./pages/EditEntry";
import Trash from "./pages/trash";
import Profile from "./pages/profile";
import ProtectedRoute from "./components/protectedRoute";

// Store and services
import { useAuthStore } from "./store/useAuthStore";
import { authService } from "./services/authService";
import { Spinner } from "./components/ui/spinner";

const App = () => {
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated, login: storeLogin } = useAuthStore();

  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('token');
      
      if (token) {
        try {
          const userData = await authService.getCurrentUser();
          localStorage.setItem('token', token);
          storeLogin(userData);
        } catch (error) {
          localStorage.removeItem('token');
        }
      }
      
      setLoading(false);
    };

    checkAuthStatus();
  }, [storeLogin]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner className="w-24 h-24 text-primary" />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Landing />} /> {/* Always show Landing page */}
            <Route 
              path="/login" 
              element={
                isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
              } 
            />
            <Route 
              path="/signup" 
              element={
                isAuthenticated ? <Navigate to="/dashboard" replace /> : <Signup />
              } 
            />

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/notes/new" element={<NewEntry />} />
              <Route path="/notes/:id" element={<EntryDetail />} />
              <Route path="/notes/:id/edit" element={<EditEntry />} />
              <Route path="/trash" element={<Trash />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            {/* Catch all route */}
            <Route 
              path="*" 
              element={
                <Navigate to={isAuthenticated ? "/dashboard" : "/"} replace />
              } 
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;