import apiClient from './apiClient'

export interface LoginCredentials {
  emailOrUsername: string
  password: string
}

export interface RegisterData {
  firstName: string
  lastName: string
  username: string
  email: string
  password: string
}

export interface User {
  id: string
  firstName: string
  lastName: string
  username: string
  email: string
  avatar?: string
  dateJoined: string
}

export interface AuthResponse {
  user: User
  token: string
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Convert field name for backend
    const backendCredentials = {
      emailAddressOrUsername: credentials.emailOrUsername, // Convert here
      password: credentials.password
    }
    
    const response = await apiClient.post('/auth/login', backendCredentials)
    return response.data
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    // Convert field names for backend
    const backendData = {
      firstName: data.firstName,
      lastName: data.lastName,
      username: data.username,
      emailAddress: data.email, // Convert "email" to "emailAddress"
      password: data.password
    }
    
    const response = await apiClient.post('/auth/register', backendData)
    return response.data
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout')
  },

  async updatePassword(data: {
    currentPassword: string
    newPassword: string
  }): Promise<void> {
    await apiClient.post('/auth/password', data)
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get('/auth/me')
    return response.data
  },
}