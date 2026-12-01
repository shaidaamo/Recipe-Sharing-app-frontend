import { useState } from "react"

function ThemeToggle() {
  const [dark, setDark] = useState(false)

  function toggleTheme() {
    document.documentElement.setAttribute("data-theme", dark ? "light" : "dark")
    setDark(!dark)
  }

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  )
}

export default ThemeToggle