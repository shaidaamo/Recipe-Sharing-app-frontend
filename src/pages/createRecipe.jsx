// import { useState } from "react"
// import { useNavigate } from "react-router"
// import { createRecipe } from "../services/recipeService"

// function CreateRecipe() {
//   const [ formData, setFormData ] = useState({
//   title:'',
//   description:'',
//   ingredients:'',  
//   steps:'',
//   cookTime:'',
//   category:'', 
//   image:'',
//   author:''})
//   const navigate = useNavigate()

//   function handleChange(event){
//     setFormData({...formData, [event.target.name]:event.target.value})
//   }

//   async function handleSubmit(event){
//     event.preventDefault()

//     const response = await createRecipe(formData)
//     navigate('/recipes')
//   }
//   return (
//     <div>
//       <h1>Create Recipe</h1>

//       <form onSubmit={handleSubmit}>

// <label htmlFor="title">Title:</label>
//   <input
//     type="text"
//     id="title"
//     name="title"
//     value={formData.title}
//     onChange={handleChange}
//     required
//   />

//   <label htmlFor="description">Description:</label>
//   <textarea
//     id="description"
//     name="description"
//     value={formData.description}
//     onChange={handleChange}
//   />

//   <label htmlFor="ingredients">Ingredients:</label>
//   <textarea
//     id="ingredients"
//     name="ingredients"
//     value={formData.ingredients}
//     onChange={handleChange}
//     required
//   />

//   <label htmlFor="steps">Steps:</label>
//   <textarea
//     id="steps"
//     name="steps"
//     value={formData.steps}
//     onChange={handleChange}
//   />

//   <label htmlFor="cookTime">Cook Time (minutes):</label>
//   <input
//     type="number"
//     id="cookTime"
//     name="cookTime"
//     min="0"
//     value={formData.cookTime}
//     onChange={handleChange}
//   />

//   <label htmlFor="category">Category:</label>
//   <select
//     id="category"
//     name="category"
//     value={formData.category}
//     onChange={handleChange}
//   >
//     <option value="">Select a category</option>
//     <option value="Breakfast">Breakfast</option>
//     <option value="Lunch">Lunch</option>
//     <option value="Dinner">Dinner</option>
//     <option value="Dessarts">Dessert</option>
//   </select>

//   <label htmlFor="image">Image URL:</label>
//   <input
//     type="string"
//     id="image"
//     name="image"
//     value={formData.image}
//     onChange={handleChange}
//   />

//         <button>Create Recipe</button>
//       </form>
//     </div>
//   )
// }

// export default CreateRecipe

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
    <div id="create-recipe" className="form-page">
      <h1 id="create-recipe-title" className="page-title">Create Recipe</h1>

      <form id="create-recipe-form" className="recipe-form" onSubmit={handleSubmit}>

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

  <label htmlFor="image">Image:</label>
<input
          id="image"
          name="image"
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files[0] ?? null)}
        />

        <button id="create-recipe-submit" className="form-submit">Create Recipe</button>
      </form>
    </div>
  )
}

export default CreateRecipe