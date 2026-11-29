import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router"
import { getRecipeById, createReview, deleteRecipeById, deleteReviewById } from "../services/recipeService"
import { useAuth } from "../context/AuthContext"



function RecipeDetails() {
  const [ recipe, setRecipe ] = useState(null)
  const [ reviews, setReviews ] = useState([])
  const [ formData, setFormData ] = useState({
    rating:'',
    reviewText:''
  })

  const navigate = useNavigate()

  const { user } = useAuth()
  console.log(user)

  function handleChange(event){
    setFormData({...formData, [event.target.name]:event.target.value})
  }



  async function handleSubmit(event){
    event.preventDefault()

    const response = await createReview(recipeId, formData)
    loadRecipe()
    setFormData({
    rating:'',
    reviewText:''
    })
  }


  const { recipeId } = useParams()

  async function loadRecipe(){
    const response = await getRecipeById(recipeId)
    console.log(response)
    setRecipe(response.recipe)
    setReviews(response.reviews)
  }

  async function handleDeleteRecipe(){
    await deleteRecipeById(recipeId)
    navigate('/recipes')
  }

  useEffect(()=>{
    loadRecipe()
  },[])


    async function handleDeleteReview(reviewId) {
    await deleteReviewById(recipeId,reviewId)
     loadRecipe()
  }


  return (
    <div>
      <h1>Recipe Details</h1>
      {recipe ?
  <>
    <h1>{recipe.title}</h1>

    {recipe.image ? <img src={recipe.image} alt={recipe.title} width="300" /> : null}

    <p>{recipe.description}</p>
    <p><b>Category:</b> {recipe.category}</p>
    <p><b>Cook Time:</b> {recipe.cookTime} minutes</p>
    <p>By: {recipe.author.username}</p>

    <h2>Ingredients</h2>
    <p>{recipe.ingredients}</p>

    <h2>Steps</h2>
    <p>{recipe.steps}</p>

    <p>Posted: {new Date(recipe.createdAt).toLocaleString()}</p>

    {user._id === recipe.author._id ? <>
      <button onClick={handleDeleteRecipe}>Delete Recipe</button>
      <Link to={`/recipes/${recipeId}/edit`}>Edit</Link>
    </> : null}

    <h2>Review</h2>
    <form onSubmit={handleSubmit}>
      <label htmlFor="rating">Rating:</label>
      <input
        type="number"
        id="rating"
        name="rating"
        value={formData.rating}
        onChange={handleChange}
      />
      <label htmlFor="reviewText">Review:</label>
      <input
        type="text"
        id="reviewText"
        name="reviewText"
        value={formData.reviewText}
        onChange={handleChange}
      />
      <button type="submit">Create Review</button>
    </form>

    {reviews.map((oneReview) =>
      <div key={oneReview._id}>
        <p>Rating: {oneReview.rating}</p>
        <p>{oneReview.reviewText}</p>
        <p>By: {oneReview.owner.username}</p>
        <p>Posted: {new Date(oneReview.createdAt).toLocaleString()}</p>
        {user._id === oneReview.owner._id ? <>
          <button onClick={() => handleDeleteReview(oneReview._id)}>Delete Review</button>
          </> : null}
      </div>
    )}
  </>
  : null}
  
 </div>)}

export default RecipeDetails