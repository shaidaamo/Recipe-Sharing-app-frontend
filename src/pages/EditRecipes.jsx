
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getRecipeById,updateRecipeById,getImageUrl } from "../services/recipeService";

function EditRecipe() {
  const [ formData, setFormData ] = useState({
  title:'',
  description:'',
  ingredients:'',
  steps:'',
  cookTime:'',
  category:''})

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
   const [image, setImage] = useState(null);
  async function handleSubmit(event){
     
    event.preventDefault()
  
    const data = new FormData()
    data.append("title", formData.title)
    data.append("description", formData.description)
    data.append("ingredients", formData.ingredients)
    data.append("steps", formData.steps)
    data.append("cookTime", formData.cookTime)
    data.append("category", formData.category)
    if (image) data.append("image", image)
  
    await updateRecipeById(recipeId, data)
    navigate('/recipes')
    }
  return (
    <div id="edit-recipe" className="form-page">
      <h1 id="edit-recipe-title" className="page-title">Edit Recipe</h1>

      <form id="edit-recipe-form" className="recipe-form" onSubmit={handleSubmit}>

<div className="form-field">
  <label htmlFor="title">Title:</label>
  <input
    className="form-input"
    type="text"
    id="title"
    name="title"
    value={formData.title}
    onChange={handleChange}
    required
  />
</div>

<div className="form-field">
  <label htmlFor="description">Description:</label>
  <textarea
    className="form-input"
    id="description"
    name="description"
    value={formData.description}
    onChange={handleChange}
  />
</div>

<div className="form-field">
  <label htmlFor="ingredients">Ingredients:</label>
  <textarea
    className="form-input"
    id="ingredients"
    name="ingredients"
    value={formData.ingredients}
    onChange={handleChange}
    required
  />
</div>

<div className="form-field">
  <label htmlFor="steps">Steps:</label>
  <textarea
    className="form-input"
    id="steps"
    name="steps"
    value={formData.steps}
    onChange={handleChange}
  />
</div>

<div className="form-field">
  <label htmlFor="cookTime">Cook Time (minutes):</label>
  <input
    className="form-input"
    type="number"
    id="cookTime"
    name="cookTime"
    min="0"
    value={formData.cookTime}
    onChange={handleChange}
  />
</div>

<div className="form-field">
  <label htmlFor="category">Category:</label>
  <select
    className="form-input"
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
</div>

<div className="form-field">
  <label htmlFor="image">Image:</label>
    {formData.image && (
    <img src={getImageUrl(formData.image)} width={150} alt="Current" />
  )}
<input
          id="image"
          name="image"
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files[0] ?? null)}
        />
</div>

        <button id="edit-recipe-submit" className="form-submit">Edit Recipe</button>
      </form>
    </div>
  )
}
export default EditRecipe