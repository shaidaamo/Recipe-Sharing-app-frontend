// import { useState, useEffect } from "react"
// import { Link, useSearchParams } from "react-router"
// import { getAllRecipes } from "../services/recipeService"


// function AllRecipes() {
//   const [ recipes, setRecipes ] = useState([])
//   const [ search, setSearch ] = useState("")
//   const [ searchParams ] = useSearchParams()
//   const category = searchParams.get("category")

//   async function loadRecipes(){
//     const response = await getAllRecipes()
//     setRecipes(response)
//   }

//   useEffect(()=>{
//     loadRecipes()
//   },[])

//   return (
//     <div>
      
//       <h1>All Recipes</h1>
//       <Link to='/'> ← To Categories</Link> <br/><br/>
//       <input
//         type="text"
//         placeholder="Search..."
//         onChange={(event) => setSearch(event.target.value)}
//       />
      
//       {recipes.map((oneRecipe) =>
//         (!category || oneRecipe.category === category) &&
//         oneRecipe.title.toLowerCase().includes(search.toLowerCase()) ? (
//           <div key={oneRecipe._id}>
//             <h2>{oneRecipe.title}</h2>
//             <img src={`${oneRecipe.image}`} width={300}></img> <br/>
//             <Link to={`/recipes/${oneRecipe._id}`}>See more</Link>
//           </div>
//         ) : null
//       )}
//     </div>
//   )
// }

// export default AllRecipes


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
    <div id="all-recipes" className="all-recipes">
      
      {/* <Link id="back-to-categories" className="back-link" to='/'> ← Back to Categories</Link> */}
      <h1 id="all-recipes-title" className="page-title">All Recipes</h1>
      
      <input
        id="recipe-search"
        className="search-input"
        type="text"
        placeholder="Search..."
        onChange={(event) => setSearch(event.target.value)}
      />
      
      <div id="recipe-grid" className="recipe-grid">
        {recipes.map((oneRecipe) =>
          (!category || oneRecipe.category === category) &&
          oneRecipe.title.toLowerCase().includes(search.toLowerCase()) ? (
            <div key={oneRecipe._id} className="recipe-card">
              <img className="recipe-card-image" src={`${oneRecipe.image}`} alt={oneRecipe.title}></img>
              <div className="recipe-card-body">
                <h2 className="recipe-card-title">{oneRecipe.title}</h2>
                <Link className="recipe-card-link" to={`/recipes/${oneRecipe._id}`}>See more</Link>
              </div>
            </div>
          ) : null
        )}
      </div>
    </div>
  )
}

export default AllRecipes