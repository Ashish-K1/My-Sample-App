// API Constants
export const API_BASE_URL = "https://jsonplaceholder.typicode.com"

// Route Constants
export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
}

// UI Constants
export const THEME = {
  COLORS: {
    PRIMARY: "#3b82f6",
    SECONDARY: "#64748b",
    SUCCESS: "#10b981",
    ERROR: "#ef4444",
    WARNING: "#f59e0b",
  },
  BREAKPOINTS: {
    SM: "640px",
    MD: "768px",
    LG: "1024px",
    XL: "1280px",
  },
}

// Status Constants
export const STATUS = {
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
}

// Local Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: "userPreferences",
  THEME_MODE: "themeMode",
}

export const COPY = {
  HOME: {
    TITLE: "Welcome to Home Page",
    DESCRIPTION:
      "This is a React application built with Redux Toolkit for state management. The app demonstrates modern React patterns with organized constants, utilities, and proper state management architecture.",
    FEATURES: [
      "Redux Toolkit for state management",
      "React Router for navigation",
      "Organized constants and utilities",
      "Async thunks for API calls",
      "Error handling and loading states",
      "Responsive design patterns",
    ],
  },
}
