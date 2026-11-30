

import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router"
import { getRecipeById, createReview, deleteRecipeById, deleteReviewById,getImageUrl } from "../services/recipeService"
import { useAuth } from "../context/AuthContext"
import { FaStar } from "react-icons/fa"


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
    <div id="recipe-details" className="recipe-details">
      <h1 id="recipe-details-title" className="page-title">Recipe Details</h1>
      {recipe ?
  <>
    <div className="recipe-main">
      {recipe.image ? <img src={getImageUrl(recipe.image)} width={300}></img> : null}

      <div className="recipe-info">
        <h1 className="recipe-title">{recipe.title}</h1>
        <p className="recipe-description">{recipe.description}</p>

        <div className="recipe-meta">
          <p className="recipe-meta-item"><b>Category:</b> {recipe.category}</p>
          <p className="recipe-meta-item"><b>Cook Time:</b> {recipe.cookTime} minutes</p>
          <p className="recipe-meta-item">By: {recipe.author.username}</p>
          <p className="recipe-meta-item">Posted: {new Date(recipe.createdAt).toLocaleString()}</p>
        </div>
      </div>
    </div>

    <div className="recipe-section">
      <h2 className="recipe-section-title">Ingredients</h2>
      <p className="recipe-section-text">{recipe.ingredients}</p>
    </div>

    <div className="recipe-section">
      <h2 className="recipe-section-title">Steps</h2>
      <p className="recipe-section-text">{recipe.steps}</p>
    </div>

    {user._id === recipe.author._id ? <div className="recipe-actions">
      <button id="delete-recipe" className="recipe-delete" onClick={handleDeleteRecipe}>Delete Recipe</button>
      <Link id="edit-recipe" className="recipe-edit" to={`/recipes/${recipeId}/edit`}>Edit</Link>
    </div> : null}
      <h2 className="section-title">Review</h2>
     {user && user._id !== recipe.author?._id && (
  <form id="review-form" className="review-form" onSubmit={handleSubmit}>
    <label>Rating:</label>
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className="star-input"
          size={24}
          color={star <= formData.rating ? "#ffc107" : "#ddd"}
          onClick={() => setFormData({ ...formData, rating: star })}
        />
      ))}
    </div>

    <label htmlFor="reviewText">Review:</label>
    <input
      className="review-input"
      type="text"
      id="reviewText"
      name="reviewText"
      value={formData.reviewText}
      onChange={handleChange}
    />
    <button id="create-review" className="review-submit" type="submit">Create Review</button>
  </form>
)}


    <div id="review-list" className="review-list">
  {reviews.length > 0 ? (
    reviews.map((oneReview) => (
      <div key={oneReview._id} className="review-card">
        <div className="review-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              size={20}
              color={star <= oneReview.rating ? "#ffc107" : "#ddd"}
            />
          ))}
        </div>
        <p className="review-text">{oneReview.reviewText}</p>
        <p className="review-author">By: {oneReview.owner?.username}</p>
        <p className="review-time">Posted: {new Date(oneReview.createdAt).toLocaleString()}</p>
        {user && user._id === oneReview.owner?._id ? (
          <button className="review-delete" onClick={() => handleDeleteReview(oneReview._id)}>Delete Review</button>
        ) : null}
      </div>
    ))
  ) : (
    <p>No reviews yet</p>
  )}
</div>
  </>
  : null}
  
 </div>
  )
}

export default RecipeDetails