import { useState, useEffect } from "react"
import { Link, useSearchParams } from "react-router"
import { getAllRecipes,getImageUrl } from "../services/recipeService"

function AllRecipes() {
  const [ recipes, setRecipes ] = useState([])
  const [ search, setSearch ] = useState("")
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
      <h1>All Recipes</h1>
      <Link to='/'> ← To Categories</Link> <br/><br/>
      <input
        type="text"
        placeholder="Search..."
        onChange={(event) => setSearch(event.target.value)}
      />
      
      {recipes.map((oneRecipe) =>
        (!category || oneRecipe.category === category) &&
        oneRecipe.title.toLowerCase().includes(search.toLowerCase()) ? (
          <div key={oneRecipe._id}>
            <h2>{oneRecipe.title}</h2>
            <img src={getImageUrl(oneRecipe.image)} width={300}></img> <br/>
            <Link to={`/recipes/${oneRecipe._id}`}>See more</Link>
          </div>
        ) : null
      )}
    </div>
  )
}

export default AllRecipes