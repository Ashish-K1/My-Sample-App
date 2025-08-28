import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { API_BASE_URL, STATUS } from "../../constants"
import { apiUtils } from "../../utils"

// Async thunk for fetching user data
export const fetchUser = createAsyncThunk("user/fetchUser", async (userId, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`)
    return await apiUtils.handleResponse(response)
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const initialState = {
  data: null,
  status: STATUS.IDLE,
  error: null,
}

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUser: (state) => {
      state.data = null
      state.status = STATUS.IDLE
      state.error = null
    },
    updateUserPreferences: (state, action) => {
      if (state.data) {
        state.data.preferences = { ...state.data.preferences, ...action.payload }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.status = STATUS.LOADING
        state.error = null
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = STATUS.SUCCESS
        state.data = action.payload
        state.error = null
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.status = STATUS.ERROR
        state.error = action.payload
      })
  },
})

export const { clearUser, updateUserPreferences } = userSlice.actions
export default userSlice.reducer
