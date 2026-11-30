// import { useState, useEffect } from 'react'
// import { getRecipeByAuthor } from '../services/recipeService'
// import { useAuth } from '../context/AuthContext'
// import { Link } from "react-router"
         

// function MyRecipes() {
//   const { user } = useAuth()
//   const [recipes, setRecipes] = useState([])
       

//   async function loadRecipes() {
//     const response = await getRecipeByAuthor()
//     setRecipes(response)
                                  
//   }

//   useEffect(() => { loadRecipes() }, [])

//   return (
//     <div>
//       <h1>My Recipes</h1>

//       {recipes.length > 0 ? (
//         recipes.map((one) => (
//           <div key={one._id}>
           
//             <h2>{one.title}</h2>
//              <img src={`${one.image}`} width={300}></img>
//             <Link to={`/recipes/${one._id}`}>See More</Link>
//           </div>
//         ))
//       ) : (
//         <p>Nothing to Show Here Yet...</p>
//       )}
//     </div>
//   )
// }

// export default MyRecipes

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
    <div id="my-recipes" className="all-recipes my-recipes">
      <h1 id="my-recipes-title" className="page-title">My Recipes</h1>

      {recipes.length > 0 ? (
        <div id="recipe-grid" className="recipe-grid">
          {recipes.map((one) => (
            <div key={one._id} className="recipe-card">
              <img className="recipe-card-image" src={`${one.image}`} alt={one.title}></img>
              <div className="recipe-card-body">
                <h2 className="recipe-card-title">{one.title}</h2>
                <Link className="recipe-card-link" to={`/recipes/${one._id}`}>See More</Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p id="my-recipes-empty" className="empty-message">Nothing to Show Here Yet...</p>
      )}
    </div>
  )
}

export default MyRecipes