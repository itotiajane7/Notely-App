import { useState, useEffect } from 'react'
import { entryService, type Entry } from '../services/entryService'

export const useEntries = () => {
  const [entries, setEntries] = useState<Entry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchEntries = async () => {
    try {
      setLoading(true)
      const data = await entryService.getAll()
      setEntries(data)
      setError(null)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch entries')
    } finally {
      setLoading(false)
    }
  }

  const createEntry = async (data: { title: string; synopsis: string; content: string }) => {
    try {
      const newEntry = await entryService.create(data)
      setEntries(prev => [newEntry, ...prev])
      return { success: true, data: newEntry }
    } catch (err: any) {
      return { success: false, error: err.message }
    }
  }

  const updateEntry = async (id: string, data: { title: string; synopsis: string; content: string }) => {
    try {
      const updatedEntry = await entryService.update(id, data)
      setEntries(prev => prev.map(entry => 
        entry.id === id ? updatedEntry : entry
      ))
      return { success: true, data: updatedEntry }
    } catch (err: any) {
      return { success: false, error: err.message }
    }
  }

  const deleteEntry = async (id: string) => {
    try {
      await entryService.softDelete(id)
      setEntries(entries.filter(entry => entry.id !== id))
      return { success: true }
    } catch (err: any) {
      setError(err.message || 'Failed to delete entry')
      return { success: false, error: err.message }
    }
  }

  useEffect(() => {
    fetchEntries()
  }, [])

  return {
    entries,
    loading,
    error,
    createEntry,
    updateEntry, // Add this line
    deleteEntry,
    refetch: fetchEntries,
  }
}