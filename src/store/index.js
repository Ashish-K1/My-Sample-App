import { configureStore } from "@reduxjs/toolkit"
import userSlice from "./slices/userSlice"
import postsSlice from "./slices/postsSlice"

export const store = configureStore({
  reducer: {
    user: userSlice,
    posts: postsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
})

