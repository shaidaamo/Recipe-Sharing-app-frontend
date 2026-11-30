import api from "./api";


export async function createRecipe(recipeBody){
    const response = await api.post('/recipes',recipeBody)
    return response.data
}

export async function getAllRecipes(){
    const response = await api.get('/recipes')
    return response.data
}


export async function getRecipeById(recipeId){
    const response = await api.get(`/recipes/${recipeId}`)
    return response.data
}

export async function updateRecipeById(recipeId, recipeBody){
    const response = await api.put(`/recipes/${recipeId}`,recipeBody)
    return response.data
}

export async function deleteRecipeById(recipeId){
    const response = await api.delete(`/recipes/${recipeId}`)
}


export async function createReview(recipeId, recipeBody){
    const response = await api.post(`/recipes/${recipeId}/reviews`,recipeBody)
    return response.data
}
export async function deleteReviewById(recipeId,reviewId){
    const response = await api.delete(`/recipes/${recipeId}/reviews/${reviewId}`)
}

export async function getRecipeByAuthor(){
    const response = await api.get('/recipes/my-recipes')
    return response.data
}
}export function getImageUrl(filename){
    return api.getUri({ url: `/uploads/${filename}` })
}