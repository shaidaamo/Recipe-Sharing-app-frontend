import React from 'react'
import { Link, useNavigate } from "react-router";

function Homepage() {
  return (
    <div>
      <h1>Browse Recipes...</h1>
      <Link to="/recipes?category=breakfast">Breakfast</Link>
      <Link to="/recipes?category=lunch">Lunch</Link>
      <Link to="/recipes?category=dinner">Dinner</Link>
      <Link to="/recipes?category=dessarts">Dessarts</Link>
    </div>
  )
}

export default Homepage