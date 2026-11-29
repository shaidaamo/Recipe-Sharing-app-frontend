import { useState,useEffect } from 'react'
import { getAllRecipes } from '../services/recipeService'
import { useAuth } from '../context/AuthContext'
import { Link } from "react-router"

function MyRecipes() {
    const {user} = useAuth()
    const [recipes,setRecipes]=useState([])
    async function loadRecipes() {
        const response = await getAllRecipes()
        setRecipes(response)
    }
    useEffect(()=>{loadRecipes()},[])
  return (
    <div >
      <h1>My Recipes</h1>
      {recipes.map((one)=><div key={one._id}>
        {user?._id === one.author ? (
            <>
            <p>{one.title}</p>
            <Link to={`/recipes/${one._id}`}>See More</Link>
            </>
        ) : <p>Nothing to Show Here Yet...</p>}
    </div>)}
    </div>
  )
}

export default MyRecipes
