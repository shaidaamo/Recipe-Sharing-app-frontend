

import { NavLink } from 'react-router'
import { useAuth } from '../context/AuthContext'
import  ThemeToggle from './ThemeToggle'

function Navbar() {
  const { logout, user} = useAuth()
  return (
    <nav id="navbar" className="navbar">
      
      
      <div id="navbar-brand" className="navbar-brand">
  <img className="navbar-logo" src="/images/logo.svg" alt="" />
  <span>Recipe Hub</span>
</div>

      <NavLink id="nav-home" className="navbar-link" to='/' end>Categories</NavLink>
      <NavLink id="nav-all-recipes" className="navbar-link" to='/recipes' end>All Recipes</NavLink>
      {user 
      ? 
      (<>
      {/* <NavLink id="nav-dashboard" className="navbar-link" to='/dashboard'>Dashboard</NavLink> */}
      <NavLink id="nav-create-recipe" className="navbar-link" to='/recipes/create'>Create Recipe</NavLink>
      <NavLink id="nav-my-recipes" className="navbar-link" to='/recipes/my-recipes'>My Recipes</NavLink>
      <ThemeToggle></ThemeToggle>
      <button id="nav-signout" className="navbar-signout" onClick={logout}>Sign Out</button>
      </>) : 
      (<>
        <NavLink id="nav-sign-up" className="navbar-link" to='/sign-up'>Sign Up</NavLink>
        <NavLink id="nav-sign-in" className="navbar-link" to='/sign-in'>Sign In</NavLink>
      </>)} 
      
    </nav>
  )
}

export default Navbar