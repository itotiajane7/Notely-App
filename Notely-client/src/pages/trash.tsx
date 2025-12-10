import { useState, useEffect } from 'react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Alert } from '../components/ui/alert'
import { Spinner } from '../components/ui/spinner'
import { Badge } from '../components/ui/badge'
import { format } from 'date-fns'

const Trash = () => {
  const [trashEntries, setTrashEntries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [restoringId, setRestoringId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  // Mock data - replace with actual API call
  const fetchTrash = async () => {
    try {
      setLoading(true)
      // For now, use mock data
      const mockTrash = [
        {
          id: '1',
          title: 'Meeting Notes',
          synopsis: 'Notes from team meeting',
          content: 'Discussed project timelines...',
          dateCreated: '2024-01-15T10:00:00Z',
          lastUpdated: '2024-01-20T14:30:00Z',
          deletedDate: '2024-12-01T09:00:00Z'
        },
        {
          id: '2',
          title: 'Project Ideas',
          synopsis: 'Brainstorming session results',
          content: 'New feature ideas...',
          dateCreated: '2024-01-10T09:00:00Z',
          lastUpdated: '2024-01-12T16:45:00Z',
          deletedDate: '2024-11-28T11:20:00Z'
        }
      ]
      setTrashEntries(mockTrash)
      setError('')
    } catch (err: any) {
      setError('Failed to load trash items')
    } finally {
      setLoading(false)
    }
  }

  const handleRestore = async (id: string) => {
    setRestoringId(id)
    try {
      // Call API to restore
      console.log('Restoring:', id)
      // Remove from local state
      setTrashEntries(prev => prev.filter(entry => entry.id !== id))
      // Show success message
      alert('Note restored successfully')
    } catch (err) {
      setError('Failed to restore note')
    } finally {
      setRestoringId(null)
    }
  }

  const handlePermanentDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this note? This action cannot be undone.')) {
      return
    }

    setDeletingId(id)
    try {
      // Call API to permanently delete
      console.log('Permanently deleting:', id)
      // Remove from local state
      setTrashEntries(prev => prev.filter(entry => entry.id !== id))
      // Show success message
      alert('Note permanently deleted')
    } catch (err) {
      setError('Failed to delete note')
    } finally {
      setDeletingId(null)
    }
  }

  const calculateDaysLeft = (deletedDate: string) => {
    const deleted = new Date(deletedDate)
    const now = new Date()
    const daysSinceDeletion = Math.floor((now.getTime() - deleted.getTime()) / (1000 * 60 * 60 * 24))
    return Math.max(0, 30 - daysSinceDeletion)
  }

  useEffect(() => {
    fetchTrash()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner className="w-8 h-8" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-6xl px-4 py-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Trash</h1>
              <p className="text-muted-foreground mt-2">
                Deleted notes are kept here for 30 days before being permanently removed
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              {trashEntries.length} item{trashEntries.length !== 1 ? 's' : ''} in trash
            </div>
          </div>
        </div>

        <Alert className="mb-8 bg-amber-50 text-amber-800 border-amber-200">
          <div className="flex items-center gap-2">
            <span>⚠️</span>
            <span>
              <strong>Note:</strong> Items in trash will be automatically and permanently deleted after 30 days.
            </span>
          </div>
        </Alert>

        {error && (
          <Alert variant="destructive" className="mb-6">
            {error}
          </Alert>
        )}

        {trashEntries.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="text-4xl mb-4">🗑️</div>
                <h3 className="text-lg font-semibold mb-2">Trash is empty</h3>
                <p className="text-muted-foreground">
                  No deleted notes to show here
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {trashEntries.map((entry) => {
              const daysLeft = calculateDaysLeft(entry.deletedDate)
              return (
                <Card key={entry.id} className="border-dashed">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <CardTitle>{entry.title}</CardTitle>
                        <CardDescription className="mt-1">
                          Deleted on {new Date(entry.deletedDate).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={daysLeft > 7 ? "outline" : "destructive"}>
                          {daysLeft} day{daysLeft !== 1 ? 's' : ''} left
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-muted-foreground">{entry.synopsis}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Created: </span>
                          {new Date(entry.dateCreated).toLocaleDateString()}
                        </div>
                        <div>
                          <span className="font-medium">Last updated: </span>
                          {new Date(entry.lastUpdated).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRestore(entry.id)}
                          disabled={restoringId === entry.id || deletingId === entry.id}
                        >
                          {restoringId === entry.id ? (
                            <>
                              <Spinner className="w-4 h-4 mr-2" />
                              Restoring...
                            </>
                          ) : (
                            'Restore'
                          )}
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handlePermanentDelete(entry.id)}
                          disabled={restoringId === entry.id || deletingId === entry.id}
                        >
                          {deletingId === entry.id ? (
                            <>
                              <Spinner className="w-4 h-4 mr-2" />
                              Deleting...
                            </>
                          ) : (
                            'Permanently Delete'
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        <div className="mt-8 pt-6 border-t">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              Deleted notes are kept for 30 days to allow for recovery.
              After 30 days, they are automatically and permanently deleted.
            </p>
            <p className="mt-2">
              To restore a note, click "Restore". To delete immediately, click "Permanently Delete".
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Trash