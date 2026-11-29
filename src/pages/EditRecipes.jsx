import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getRecipeById,updateRecipeById } from "../services/recipeService";

function EditRecipe() {
  const [ formData, setFormData ] = useState({
  title:'',
  description:'',
  ingredients:'',
  steps:'',
  cookTime:'',
  category:'',
  image:'',
  author:''})

const navigate = useNavigate()
const { recipeId } = useParams();

   async function loadRecipe() {
       const response = await getRecipeById(recipeId);
       setFormData(response.recipe);
     }

     useEffect(() => {
         loadRecipe();
       }, []);

    function handleChange(event){
    setFormData({...formData, [event.target.name]:event.target.value})
  }
  async function handleSubmit(event){
    event.preventDefault()

    const response = await updateRecipeById(recipeId,formData)
    navigate('/recipes')
  }
  return (
    <div>
      <h1>Create Recipe</h1>

      <form onSubmit={handleSubmit}>

<label htmlFor="title">Title:</label>
  <input
    type="text"
    id="title"
    name="title"
    value={formData.title}
    onChange={handleChange}
    required
  />

  <label htmlFor="description">Description:</label>
  <textarea
    id="description"
    name="description"
    value={formData.description}
    onChange={handleChange}
  />

  <label htmlFor="ingredients">Ingredients:</label>
  <textarea
    id="ingredients"
    name="ingredients"
    value={formData.ingredients}
    onChange={handleChange}
    required
  />

  <label htmlFor="steps">Steps:</label>
  <textarea
    id="steps"
    name="steps"
    value={formData.steps}
    onChange={handleChange}
  />

  <label htmlFor="cookTime">Cook Time (minutes):</label>
  <input
    type="number"
    id="cookTime"
    name="cookTime"
    min="0"
    value={formData.cookTime}
    onChange={handleChange}
  />

  <label htmlFor="category">Category:</label>
  <select
    id="category"
    name="category"
    value={formData.category}
    onChange={handleChange}
  >
    <option value="">Select a category</option>
    <option value="Breakfast">Breakfast</option>
    <option value="Lunch">Lunch</option>
    <option value="Dinner">Dinner</option>
    <option value="Dessarts">Dessert</option>
  </select>

  <label htmlFor="image">Image URL:</label>
  <input
    type="string"
    id="image"
    name="image"
    value={formData.image}
    onChange={handleChange}
  />

        <button>Edit Recipe</button>
      </form>
    </div>
  )
}
export default EditRecipe