import { Link, useNavigate } from 'react-router-dom'
import { Button } from './button'
import { Avatar } from './avatar'
import { useAuthStore } from '../../store/useAuthStore'

const Header = () => {
  const { user, isAuthenticated, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!isAuthenticated) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📓</span>
            <h1 className="text-xl font-bold">Notely</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link to="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📓</span>
          <h1 className="text-xl font-semibold">Notely</h1>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/dashboard">My Notes</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/notes/new">New Entry</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/trash">Trash</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/profile">Profile</Link>
          </Button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-sm">
            Welcome, {user?.firstName}!
          </div>
          <Avatar>
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </Avatar>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Header