# RecipeHub Frontend

## Overview

**How it works**

1. **Sign up and sign in:** Create an account with a username and password. Most pages are protected, so you need to be signed in to view and manage recipes.
2. **Browse by category:** The homepage shows four categories: Breakfast, Lunch, Dinner and Desserts. Clicking one opens the recipes in that category.
3. **Find a recipe:** The All Recipes page lists every recipe as a card with a photo. You can search by title or filter by category.
4. **View the details:** Opening a recipe shows its photo, description, category, cook time, author, ingredients and steps.
5. **Rate and review:** Leave a star rating (1 to 5) and a written review on any recipe, and read what others have said.
6. **Share your own recipes:** Use Create Recipe to add a title, description, ingredients, steps, cook time, category and image.
7. **Manage your recipes:** The My Recipes page lists everything you have posted. You can edit or delete your own recipes, and delete your own reviews.

**Built with**

React, React Router, React Icons, and a custom CSS theme. The frontend connects to the RecipeHub backend (Node.js, Express and MongoDB) through its API.

## Live Application

- **Frontend:** [Deployed frontend](https://recipe-sharing-app-frontend.netlify.app/)
- **Backend API:** [Deployed Backend](https://recipe-sharing-app-backend-a5lk.onrender.com/)
- **Backend Repository:** [Backend Repository](https://github.com/shaidaamo/Recipe-Sharing-app-backend)

## Screenshots

### Home Page
![alt text](homepage.png)
### Feature Page
![alt text](allRecipes.png)
![alt text](createRecipe.png)
![alt text](recipeDetails.png)
### Other pages
![alt text](myRecipes.png)


## Technologies Used

- React
- Vite
- React Router
- Axios Package
- HTML & CSS 
- Multer Package
- React Icons




## Features

- User registration and login with a username and password
- Protected routes, so only signed-in users can view and manage recipes
- Browse recipes by category: Breakfast, Lunch, Dinner and Desserts
- All Recipes page with search bar.
- Recipe details page with photo, description, category, cook time, author, ingredients and steps
- Star ratings (1 to 5) and written reviews on every recipe
- Create new recipes with an image, ingredients, steps, cook time and category
- Edit and delete your own recipes
- Delete your own reviews
- My Recipes page that lists everything you have posted
- Responsive layout with a sidebar menu that becomes a top bar on small screens


## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── pages/
├── services/
├── App.jsx
└── main.jsx
└── index.css
 

```

## Getting Started

### Prerequisites

Install the following before running the project:

- node.js

[The backend API has to be working.](https://recipe-sharing-app-backend-a5lk.onrender.com/)
## Installation

### 1. Clone the repository

```bash
git clone https://github.com/shaidaamo/Recipe-Sharing-app-frontend
cd Recipe-Sharing-app-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

### 4. Start the development server

```bash
npm run dev
```

Go to:

```text
http://localhost:5173
```


## Application Routes

| Route                       | Page              | Access         |
| --------------------------- | ----------------- | -------------- |
| `/`                         | Home page         | Public         |
| `/sign-up`                 | Registration page | Public         |
| `/sign-in`                    | Login page        | Public         |
| `/recipes`                 | Recipes list      | Authenticated         |
| `/recipes/:recipeId`      | Recipe details   | Authenticated         |
| `/recipes/create`             | Create Recipe    | Authenticated  |
| `/recipes/:recipeId/edit` | Edit Recipe      | Owner |
| `/recipes/My-Recipes`                         |  My-Recipes       |Owner


## User Stories
1. As a user, I want to register with my username, and password so that I can post recipes and write reviews.
2. As a user, I want to log in with my username and password so that I can access my account and protected features.
3. As a user, I want to log out so that my account stays secure on shared devices.
4. As a user, I want to create a recipe with a title, ingredients, steps, cook time, and category so that I can share it with others.
5. As a user, I want to browse a list of all recipes so that I can find something to cook.
6. As a user, I want to view a recipe’s full details (ingredients, steps, cook time, and author) so that I can follow it.
7. As a user, I want to edit my own recipes so that I can fix mistakes or improve them.
8. As a user, I want to delete my own recipes so that I can remove them when I no longer want them shared.
9. As a user, I want a My Recipes page so that I can manage all my recipes in one place.
10. As a user, I want to rate a recipe from 1 to 5 stars and leave a comment so that I can share my experience.
11. As a user, I want to read other people’s reviews on a recipe so that I can decide whether it is worth trying.
12. As a user, I want to see the star rating on each recipe card so that I can quickly spot the best-rated recipes.
13. As a user, I want to search recipes by title so that I can quickly find what I am looking for.
14. As a user, I want to browse recipes by category (breakfast, lunch, dinner, dessert) so that I can find meals that fit the time of day.
15. As a user, I want only logged-in users to create recipes and reviews, and only authors to edit or delete their own recipes, so that my content stays safe and nobody can change it.
16. As a user, I want delete my own review so that I can correct my rating or remove a comment I no longer agree with.


## Future Enhancements
1. Exporting to Excel or PDF
2. Translation
3. Google Login
4. Password Reset
5. Favorite Recipes Page

## Team Members

| Name         | GitHub           |
| ------------ | ---------------- |
| Shaima Ahmed | Shaima-AA |
| Shaida S.Ali | shaidaamo |


## Credits
1. E- mail: shaimaawadh55@gmail.com
2. E- mail: Shaidasayedali03@gmail.com