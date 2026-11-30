import { useState, useEffect } from 'react'
import { getRecipeByAuthor,getImageUrl } from '../services/recipeService'
import { useAuth } from '../context/AuthContext'
import { Link } from "react-router"
         

function MyRecipes() {
  const { user } = useAuth()
  const [recipes, setRecipes] = useState([])
       

  async function loadRecipes() {
    const response = await getRecipeByAuthor()
    setRecipes(response)
                                  
  }

  useEffect(() => { loadRecipes() }, [])

  return (
    <div>
      <h1>My Recipes</h1>

      {recipes.length > 0 ? (
        recipes.map((one) => (
          <div key={one._id}>
           
            <h2>{one.title}</h2>
              <img src={getImageUrl(one.image)} width={300}></img>
            <Link to={`/recipes/${one._id}`}>See More</Link>
          </div>
        ))
      ) : (
        <p>Nothing to Show Here Yet...</p>
      )}
    </div>
  )
}

export default MyRecipes