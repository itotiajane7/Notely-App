import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert } from '../components/ui/alert'
import { Label } from '../components/ui/label'
import { Card } from '../components/ui/card'
import { Avatar } from '../components/ui/avatar'
import { Button } from '../components/ui/button'
import { Spinner } from '../components/ui/spinner'
import { useEntries } from '../hooks/useEntries'
import { useAuthStore } from '../store/useAuthStore'

const Dashboard = () => {
  const { user } = useAuthStore()
  const { entries, loading: isLoading, deleteEntry, error } = useEntries()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      await deleteEntry(id)
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner className="h-8 w-8" />
          <Label>Loading your notes...</Label>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive">
          Error loading notes: {error}
        </Alert>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Avatar>
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </Avatar>
            <div>
              <h1 className="text-lg font-semibold">Welcome, {user?.firstName}</h1>
              <Label className="text-muted-foreground">My Notes Dashboard</Label>
            </div>
          </div>
          <Button asChild>
            <Link to="/notes/new">New Note</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1 container px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Your Notes</h2>
          <Label className="text-muted-foreground">
            {entries.length} note{entries.length !== 1 ? 's' : ''} total
          </Label>
        </div>

        {entries.length === 0 ? (
          <Card className="p-8 text-center">
            <Alert>
              <Label className="text-lg font-semibold">No notes yet</Label>
              <p className="mt-2 text-muted-foreground">
                Start by creating your first note!
              </p>
              <Button className="mt-4" asChild>
                <Link to="/notes/new">Create First Note</Link>
              </Button>
            </Alert>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {entries.map((entry) => (
              <Card key={entry.id} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{entry.title}</h3>
                    <Label className="text-sm text-muted-foreground">
                      {new Date(entry.lastUpdated).toLocaleDateString()}
                    </Label>
                  </div>
                  <Avatar className="h-8 w-8">
                    {user?.firstName?.[0]}
                  </Avatar>
                </div>
                
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {entry.synopsis}
                </p>
                
                <div className="flex justify-between items-center">
                  <Button variant="outline" size="sm" asChild>
                    <Link to={`/notes/${entry.id}`}>
                      Read More
                    </Link>
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/notes/${entry.id}/edit`}>
                        Edit
                      </Link>
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDelete(entry.id)}
                      disabled={deletingId === entry.id}
                    >
                      {deletingId === entry.id ? (
                        <Spinner className="h-4 w-4" />
                      ) : (
                        'Delete'
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard