import { useState, useEffect } from "react"
import { Link, useSearchParams } from "react-router"
import { getAllRecipes } from "../services/recipeService"

function AllRecipes() {
  const [ recipes, setRecipes ] = useState([])
  const [ searchParams ] = useSearchParams()
const category = searchParams.get("category")


  async function loadRecipes(){
    const response = await getAllRecipes()
    setRecipes(response)
  }

  useEffect(()=>{
    loadRecipes()
  },[])

  return (
    <div>
      <h1>Recipes</h1>

      {recipes.map((oneRecipe) =>
  !category || oneRecipe.category === category ? (
    <div key={oneRecipe._id}>
      <h2>{oneRecipe.title}</h2>
      <Link to={`/recipes/${oneRecipe._id}`}>See more</Link>
    </div>
  ) : null
)}
    </div>
  )
}

export default AllRecipes