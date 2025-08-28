"use client"

import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchUser } from "../store/slices/userSlice"
import { THEME, COPY } from "../constants"

const Home = () => {
  const dispatch = useDispatch()
  const { data: user } = useSelector((state) => state.user)

  useEffect(() => {
    if (!user) {
      dispatch(fetchUser(1)) // Fetch user with ID 1
    }
  }, [dispatch, user])

  const cardStyle = {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "2rem",
  }

  return (
    <div>
      <div style={cardStyle}>
        <h1 style={{ color: THEME.COLORS.PRIMARY, marginBottom: "1rem" }}>{COPY.HOME.TITLE}</h1>
        <p style={{ color: THEME.COLORS.SECONDARY, fontSize: "1.1rem", lineHeight: "1.6" }}>{COPY.HOME.DESCRIPTION}</p>
      </div>

    </div>
  )
}

export default Home
