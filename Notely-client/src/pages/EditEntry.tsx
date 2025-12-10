import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Label } from '../components/ui/label'
import { Alert } from '../components/ui/alert'
import { Spinner } from '../components/ui/spinner'
import { useEntries } from '../hooks/useEntries'

const EditEntry = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { entries, loading, updateEntry } = useEntries()
  
  const [formData, setFormData] = useState({
    title: '',
    synopsis: '',
    content: ''
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [entry, setEntry] = useState<any>(null)

  // Find the entry by ID
  useEffect(() => {
    if (id && entries.length > 0) {
      const foundEntry = entries.find(entry => entry.id === id)
      if (foundEntry) {
        setEntry(foundEntry)
        setFormData({
          title: foundEntry.title,
          synopsis: foundEntry.synopsis,
          content: foundEntry.content
        })
      } else {
        setError('Note not found')
      }
    }
  }, [id, entries])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id: fieldId, value } = e.target
    setFormData(prev => ({ ...prev, [fieldId]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    // Validation
    if (!formData.title.trim()) {
      setError('Title is required')
      return
    }
    if (!formData.synopsis.trim()) {
      setError('Synopsis is required')
      return
    }
    if (!formData.content.trim()) {
      setError('Content is required')
      return
    }
    if (!id) {
      setError('Invalid note ID')
      return
    }

    setIsSubmitting(true)
    
    try {
      const result = await updateEntry(id, formData)
      if (result.success) {
        navigate(`/notes/${id}`)
      } else {
        setError(result.error || 'Failed to update note')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update note')
    } finally {
      setIsSubmitting(false)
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

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Edit Note</h1>
          <p className="text-muted-foreground mt-2">
            Update your note details
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Edit Entry Details</CardTitle>
            <CardDescription>
              Modify the details of your note. All fields are required.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter a descriptive title"
                    value={formData.title}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  <p className="text-xs text-muted-foreground">
                    A short, descriptive heading for your note
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="synopsis">Synopsis *</Label>
                  <Input
                    id="synopsis"
                    placeholder="Brief summary of your note"
                    value={formData.synopsis}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  <p className="text-xs text-muted-foreground">
                    A brief summary or overview of what this note contains
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Content *</Label>
                  <Textarea
                    id="content"
                    placeholder="Write your note here... (Markdown supported)"
                    value={formData.content}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    rows={15}
                    className="min-h-[300px] font-mono"
                  />
                  <p className="text-xs text-muted-foreground">
                    Write your note content here. You can use Markdown for formatting.
                  </p>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  {error}
                </Alert>
              )}

              <div className="flex justify-end gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate(`/notes/${id}`)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Updating...' : 'Update Note'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default EditEntry