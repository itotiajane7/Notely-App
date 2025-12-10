// src/services/userService.ts
import apiClient from './apiClient'

export interface UpdateUserData {
  firstName?: string
  lastName?: string
  username?: string
  email?: string
  avatar?: string
}

export const userService = {
  async updateProfile(data: UpdateUserData) {
    const response = await apiClient.patch('/user', data)
    return response.data
  },

  async uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
    const formData = new FormData()
    formData.append('avatar', file)
    
    const response = await apiClient.post('/user/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },
}