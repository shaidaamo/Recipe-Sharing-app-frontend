// import { Route, Routes } from "react-router";
// import Navbar from "./components/Navbar";
// import SignupPage from "./pages/auth/SignupPage";
// import Homepage from "./pages/Homepage";
// import SignInPage from "./pages/auth/SigninPage";
// import Dashboard from "./pages/Dashboard";
// import CreateRecipe from './pages/createRecipe'
// import AllRecipes from './pages/allRecipes';
// import ProtectedRoute from "./components/ProtectedRoute";
// import RecipeDetails from './pages/recipeDetails'
// import EditRecipe from './pages/EditRecipes'
// import MyRecipes from './pages/My-Recipes'

// function App() {
//   return (
//     <div>
//       <Navbar/>
//       <Routes>
//         <Route path="/" element={<Homepage />} />
//         <Route path="/sign-up" element={<SignupPage />} />
//         <Route path="/sign-in" element={<SignInPage />} />
//         <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
//         <Route path="/recipes/create" element={<ProtectedRoute><CreateRecipe/></ProtectedRoute>} />
//         <Route path="/recipes" element={<ProtectedRoute><AllRecipes/></ProtectedRoute>} />
//         <Route path="/recipes/:recipeId" element={<ProtectedRoute><RecipeDetails/></ProtectedRoute>} />
//         <Route path="/recipes/:recipeId/edit" element={<ProtectedRoute><EditRecipe/></ProtectedRoute>} />
//         <Route path="/recipes/My-Recipes" element={<ProtectedRoute><MyRecipes/></ProtectedRoute>} />



        
//       </Routes>
//     </div>
//   );
// }

// export default App;

import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import CreateRecipe from './pages/createRecipe'
import AllRecipes from './pages/allRecipes';
import ProtectedRoute from "./components/ProtectedRoute";
import RecipeDetails from './pages/recipeDetails'
import EditRecipe from './pages/EditRecipes'
import MyRecipes from './pages/My-Recipes'

function App() {
  return (
    <div id="app-layout" className="app-layout">
      <Navbar/>
      <main id="app-content" className="app-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignupPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/recipes/create" element={<ProtectedRoute><CreateRecipe/></ProtectedRoute>} />
          <Route path="/recipes" element={<ProtectedRoute><AllRecipes/></ProtectedRoute>} />
          <Route path="/recipes/:recipeId" element={<ProtectedRoute><RecipeDetails/></ProtectedRoute>} />
          <Route path="/recipes/:recipeId/edit" element={<ProtectedRoute><EditRecipe/></ProtectedRoute>} />
          <Route path="/recipes/My-Recipes" element={<ProtectedRoute><MyRecipes/></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
