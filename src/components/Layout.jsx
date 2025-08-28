import { Link, useLocation } from "react-router-dom"
import { ROUTES, THEME } from "../constants"

const Layout = ({ children }) => {
  const location = useLocation()

  const navItems = [
    { path: ROUTES.HOME, label: "Home" },
    { path: ROUTES.DASHBOARD, label: "Dashboard" },
  ]

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      <nav
        style={{
          backgroundColor: THEME.COLORS.PRIMARY,
          padding: "1rem 2rem",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1 style={{ color: "white", margin: 0, fontSize: "1.5rem" }}>My App</h1>
          <div style={{ display: "flex", gap: "1rem" }}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  color: "white",
                  textDecoration: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "4px",
                  backgroundColor: location.pathname === item.path ? "rgba(255,255,255,0.2)" : "transparent",
                  transition: "background-color 0.2s",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <main style={{ margin: "0 auto", padding: "2rem" }}>{children}</main>
    </div>
  )
}

export default Layout
