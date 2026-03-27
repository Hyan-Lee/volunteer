import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UserState {
  userInfo: {
    userId: string | number
    name: string
    [key: string]: any
  } | null
  token: string | null
  isAuthenticated: boolean
}

// Initial state: try to load from localStorage
const loadState = (): UserState => {
  try {
    const loginUserStr = localStorage.getItem('loginUser')
    const token = localStorage.getItem('token')
    
    if (loginUserStr && token) {
      return {
        userInfo: JSON.parse(loginUserStr),
        token,
        isAuthenticated: true
      }
    }
  } catch (e) {
    console.error('Failed to load user state', e)
  }
  
  return {
    userInfo: null,
    token: null,
    isAuthenticated: false
  }
}

const initialState: UserState = loadState()

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ userInfo: any; token: string }>) => {
      state.userInfo = action.payload.userInfo
      state.token = action.payload.token
      state.isAuthenticated = true
      
      // Sync to localStorage
      localStorage.setItem('loginUser', JSON.stringify(action.payload.userInfo))
      localStorage.setItem('token', action.payload.token)
    },
    logout: (state) => {
      state.userInfo = null
      state.token = null
      state.isAuthenticated = false
      
      // Clear localStorage
      localStorage.removeItem('loginUser')
      localStorage.removeItem('token')
    },
    updateUserInfo: (state, action: PayloadAction<any>) => {
      if (state.userInfo) {
        state.userInfo = { ...state.userInfo, ...action.payload }
        localStorage.setItem('loginUser', JSON.stringify(state.userInfo))
      }
    }
  }
})

export const { login, logout, updateUserInfo } = userSlice.actions
export default userSlice.reducer
