import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from '../pages/Landing'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import Dashboard from '../pages/Dashboard'
import NewEntry from '../pages/NewEntry'
import EntryDetail from '../pages/EntryDetail'
import EditEntry from '../pages/EditEntry'
import Trash from '../pages/Trash'
import Profile from '../pages/Profile'
import ProtectedRoute from '../components/ProtectedRoute'
import { useAuthStore } from '../store/auth'

const AppRoutes = () => {
  const { isAuthenticated } = useAuthStore()

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Landing />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Signup />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/notes/new" element={<NewEntry />} />
        <Route path="/notes/:id" element={<EntryDetail />} />
        <Route path="/notes/:id/edit" element={<EditEntry />} />
        <Route path="/trash" element={<Trash />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default AppRoutes