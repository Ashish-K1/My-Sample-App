import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { API_BASE_URL, STATUS } from "../../constants"
import { apiUtils } from "../../utils"

// Async thunk for fetching posts
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async (_, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`)
    return await apiUtils.handleResponse(response)
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

// Async thunk for creating a post
export const createPost = createAsyncThunk("posts/createPost", async (postData, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: "POST",
      headers: apiUtils.createHeaders(),
      body: JSON.stringify(postData),
    })
    return await apiUtils.handleResponse(response)
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const initialState = {
  items: [],
  status: STATUS.IDLE,
  error: null,
  createStatus: STATUS.IDLE,
}

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    clearPosts: (state) => {
      state.items = []
      state.status = STATUS.IDLE
      state.error = null
    },
    addPost: (state, action) => {
      state.items.unshift(action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch posts
      .addCase(fetchPosts.pending, (state) => {
        state.status = STATUS.LOADING
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = STATUS.SUCCESS
        state.items = action.payload
        state.error = null
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = STATUS.ERROR
        state.error = action.payload
      })
      // Create post
      .addCase(createPost.pending, (state) => {
        state.createStatus = STATUS.LOADING
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.createStatus = STATUS.SUCCESS
        state.items.unshift(action.payload)
      })
      .addCase(createPost.rejected, (state, action) => {
        state.createStatus = STATUS.ERROR
        state.error = action.payload
      })
  },
})

export const { clearPosts, addPost } = postsSlice.actions
export default postsSlice.reducer
