import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user} = useAuth()
  return (
    <nav>
      <Link to='/'>Homepage</Link> 
      <Link to='/recipes' >All Recipes</Link>
      {user 
      ? 
      (<>
      <Link to='/dashboard'>Dashboard</Link>
      <Link to='/recipes/create'>Create Recipe</Link>
      <Link to='/recipes/my-recipes'>My Recipes</Link>
      <button onClick={logout}>Sign Out</button>
      </>) : 
      (<>
        <Link to='/sign-up'>Sign Up</Link>
        <Link to='/sign-in'>Sign In</Link>
      </>)}
    </nav>
  )
}

export default Navbar