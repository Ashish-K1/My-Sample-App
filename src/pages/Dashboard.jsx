"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchPosts, createPost } from "../store/slices/postsSlice"
import { STATUS, THEME } from "../constants"
import { validators } from "../utils"

const Dashboard = () => {
  const dispatch = useDispatch()
  const { items: posts, status, createStatus, error } = useSelector((state) => state.posts)

  const [newPost, setNewPost] = useState({ title: "", body: "" })
  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts())
    }
  }, [dispatch, posts.length])

  const validateForm = () => {
    const errors = {}

    if (!validators.required(newPost.title)) {
      errors.title = "Title is required"
    } else if (!validators.minLength(newPost.title, 3)) {
      errors.title = "Title must be at least 3 characters"
    }

    if (!validators.required(newPost.body)) {
      errors.body = "Body is required"
    } else if (!validators.minLength(newPost.body, 10)) {
      errors.body = "Body must be at least 10 characters"
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      dispatch(
        createPost({
          ...newPost,
          userId: 1,
          id: Date.now(), // Temporary ID for demo
        }),
      )
      setNewPost({ title: "", body: "" })
      setFormErrors({})
    }
  }

  const cardStyle = {
    backgroundColor: "white",
    padding: "1.5rem",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "1.5rem",
  }

  const inputStyle = {
    width: "100%",
    padding: "0.75rem",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "1rem",
    marginBottom: "0.5rem",
  }

  const buttonStyle = {
    backgroundColor: THEME.COLORS.PRIMARY,
    color: "white",
    padding: "0.75rem 1.5rem",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "background-color 0.2s",
  }

  return (
    <div>
      <div style={cardStyle}>
        <h1 style={{ color: THEME.COLORS.PRIMARY, marginBottom: "1rem" }}>Dashboard</h1>
        <p style={{ color: THEME.COLORS.SECONDARY, marginBottom: "2rem" }}>
          Manage your posts and view analytics. Create new posts and track engagement.
        </p>

        <form onSubmit={handleSubmit}>
          <h3 style={{ color: THEME.COLORS.PRIMARY, marginBottom: "1rem" }}>Create New Post</h3>

          <div style={{ marginBottom: "1rem" }}>
            <input
              type="text"
              placeholder="Post title..."
              value={newPost.title}
              onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              style={{
                ...inputStyle,
                borderColor: formErrors.title ? THEME.COLORS.ERROR : "#d1d5db",
              }}
            />
            {formErrors.title && (
              <p style={{ color: THEME.COLORS.ERROR, fontSize: "0.875rem", margin: "0.25rem 0" }}>{formErrors.title}</p>
            )}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <textarea
              placeholder="Post content..."
              value={newPost.body}
              onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
              rows={4}
              style={{
                ...inputStyle,
                borderColor: formErrors.body ? THEME.COLORS.ERROR : "#d1d5db",
                resize: "vertical",
              }}
            />
            {formErrors.body && (
              <p style={{ color: THEME.COLORS.ERROR, fontSize: "0.875rem", margin: "0.25rem 0" }}>{formErrors.body}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={createStatus === STATUS.LOADING}
            style={{
              ...buttonStyle,
              opacity: createStatus === STATUS.LOADING ? 0.7 : 1,
            }}
          >
            {createStatus === STATUS.LOADING ? "Creating..." : "Create Post"}
          </button>
        </form>
      </div>

      <div style={cardStyle}>
        <h2 style={{ color: THEME.COLORS.PRIMARY, marginBottom: "1rem" }}>Recent Posts ({posts.length})</h2>

        {status === STATUS.LOADING && (
          <div
            style={{
              padding: "2rem",
              textAlign: "center",
              color: THEME.COLORS.SECONDARY,
            }}
          >
            Loading posts...
          </div>
        )}

        {status === STATUS.ERROR && (
          <div
            style={{
              padding: "1rem",
              backgroundColor: "#fee2e2",
              color: THEME.COLORS.ERROR,
              borderRadius: "4px",
              border: `1px solid ${THEME.COLORS.ERROR}`,
            }}
          >
            Error loading posts: {error}
          </div>
        )}

        {status === STATUS.SUCCESS && (
          <div style={{ display: "grid", gap: "1rem" }}>
            {posts.slice(0, 10).map((post) => (
              <div
                key={post.id}
                style={{
                  padding: "1rem",
                  border: "1px solid #e5e7eb",
                  borderRadius: "6px",
                  backgroundColor: "#fafafa",
                }}
              >
                <h4
                  style={{
                    color: THEME.COLORS.PRIMARY,
                    margin: "0 0 0.5rem 0",
                    fontSize: "1.1rem",
                  }}
                >
                  {post.title}
                </h4>
                <p
                  style={{
                    color: THEME.COLORS.SECONDARY,
                    margin: "0 0 0.5rem 0",
                    lineHeight: "1.5",
                  }}
                >
                  {post.body}
                </p>
                <small style={{ color: "#9ca3af" }}>
                  Post ID: {post.id} | User ID: {post.userId}
                </small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
