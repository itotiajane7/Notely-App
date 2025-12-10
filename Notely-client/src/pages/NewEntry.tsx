import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Label } from '../components/ui/label'
import { Alert } from '../components/ui/alert'
import { useEntries } from '../hooks/useEntries'

const NewEntry = () => {
  const navigate = useNavigate()
  const { createEntry } = useEntries()
  
  const [formData, setFormData] = useState({
    title: '',
    synopsis: '',
    content: ''
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({ ...prev, [id]: value }))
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

    setIsLoading(true)
    
    try {
      const result = await createEntry(formData)
      if (result.success) {
        navigate('/dashboard')
      } else {
        setError(result.error || 'Failed to create note')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create note')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Create New Note</h1>
          <p className="text-muted-foreground mt-2">
            Capture your thoughts, ideas, and inspirations
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>New Entry Details</CardTitle>
            <CardDescription>
              Fill in the details for your new note. All fields are required.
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
                    disabled={isLoading}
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
                    disabled={isLoading}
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
                    disabled={isLoading}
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
                  onClick={() => navigate('/dashboard')}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Creating...' : 'Create Note'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default NewEntry