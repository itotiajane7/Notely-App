import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Alert } from '../components/ui/alert'
import { Spinner } from '../components/ui/spinner'
import { Badge } from '../components/ui/badge'
import { useEntries } from '../hooks/useEntries'
import { format } from 'date-fns'
import ReactMarkdown from 'react-markdown'

const EntryDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { entries, loading, deleteEntry } = useEntries()
  
  const [entry, setEntry] = useState<any>(null)
  const [error, setError] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Safe date formatting function
  const formatDate = (dateString: string | null | undefined): string => {
    if (!dateString) return 'No date';
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return 'Invalid date';
      }
      return format(date, 'MMM dd, yyyy');
    } catch (error) {
      console.error('Date formatting error:', error);
      return 'Date error';
    }
  };

  // Find the entry by ID
  useEffect(() => {
    if (id && entries.length > 0) {
      const foundEntry = entries.find(entry => entry.id === id)
      if (foundEntry) {
        if (foundEntry.isDeleted) {
          setError('This note has been deleted')
        } else {
          setEntry(foundEntry)
        }
      } else {
        setError('Note not found')
      }
    }
  }, [id, entries])

  const handleDelete = async () => {
    if (!id || !window.confirm('Are you sure you want to delete this note? It will be moved to trash.')) {
      return
    }

    setIsDeleting(true)
    try {
      const result = await deleteEntry(id)
      if (result.success) {
        navigate('/dashboard')
      } else {
        setError(result.error || 'Failed to delete note')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete note')
    } finally {
      setIsDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner className="w-8 h-8" />
      </div>
    )
  }

  if (error && !entry) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          {error}
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => navigate('/dashboard')}
          >
            Back to Dashboard
          </Button>
        </Alert>
      </div>
    )
  }

  if (!entry) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          Note not found
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => navigate('/dashboard')}
          >
            Back to Dashboard
          </Button>
        </Alert>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">{entry.title}</h1>
              <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                <span>Created: {formatDate(entry.dateCreated || entry.createdAt)}</span>
                <span>•</span>
                <span>Updated: {formatDate(entry.lastUpdated || entry.updatedAt)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" asChild>
                <Link to="/dashboard">Back</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to={`/notes/${id}/edit`}>Edit</Link>
              </Button>
              <Button 
                variant="destructive"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Synopsis</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{entry.synopsis}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Content</CardTitle>
            <Badge variant="outline" className="w-fit">
              Markdown
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <ReactMarkdown>{entry.content}</ReactMarkdown>
            </div>
          </CardContent>
        </Card>

        {error && (
          <Alert variant="destructive" className="mt-6">
            {error}
          </Alert>
        )}

        <div className="mt-8 pt-6 border-t flex justify-between">
          <Button variant="ghost" asChild>
            <Link to="/dashboard">← All Notes</Link>
          </Button>
          <div className="flex gap-4">
            <Button variant="outline" asChild>
              <Link to={`/notes/${id}/edit`}>Edit Note</Link>
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? 'Moving to Trash...' : 'Move to Trash'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EntryDetail