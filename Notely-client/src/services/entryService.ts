import apiClient from './apiClient'

// Define the Entry interface
export interface Entry {
  id: string
  title: string
  synopsis: string
  content: string
  isDeleted: boolean
  dateCreated: string
  lastUpdated: string
  userId: string
}

// Create the service object
export const entryService = {
  // Get all entries
  getAll: async (): Promise<Entry[]> => {
    const response = await apiClient.get('/entries')
    return response.data
  },

  // Get entry by ID
  getById: async (id: string): Promise<Entry> => {
    const response = await apiClient.get(`/entry/${id}`)
    return response.data
  },

  // Create a new entry
  create: async (data: { title: string; synopsis: string; content: string }): Promise<Entry> => {
    const response = await apiClient.post('/entries', data)
    return response.data
  },

  // Update an entry
  update: async (id: string, data: Partial<Entry>): Promise<Entry> => {
    const response = await apiClient.patch(`/entry/${id}`, data)
    return response.data
  },

  // Soft delete an entry
  softDelete: async (id: string): Promise<void> => {
    await apiClient.delete(`/entry/${id}`)
  },

  // Get trash entries
  getTrash: async (): Promise<Entry[]> => {
    const response = await apiClient.get('/entries/trash')
    return response.data
  },

  // Restore entry from trash
  restore: async (id: string): Promise<void> => {
    await apiClient.patch(`/entry/restore/${id}`)
  },

  // Permanent delete
  permanentDelete: async (id: string): Promise<void> => {
    await apiClient.delete(`/entry/permanent/${id}`)
  }
}