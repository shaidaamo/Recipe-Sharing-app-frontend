import { useState } from "react"
import { useNavigate } from "react-router"
import { createRecipe } from "../services/recipeService"

function CreateRecipe() {
 
  const [ formData, setFormData ] = useState({
    
  title:'',
  description:'',
  ingredients:'',  
  steps:'',
  cookTime:'',
  category:''})
  const navigate = useNavigate()

  function handleChange(event){
    setFormData({...formData, [event.target.name]:event.target.value})
  }
 const [submitting, setSubmitting] = useState(false);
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

  await createRecipe(data)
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

  <label htmlFor="image">Image:</label>
<input
          id="image"
          name="image"
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files[0] ?? null)}
        />

        <button>Create Recipe</button>
      </form>
    </div>
  )
}

export default CreateRecipe