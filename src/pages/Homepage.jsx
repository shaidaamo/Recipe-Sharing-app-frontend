import React from 'react'
import { Link, useNavigate } from "react-router";

function Homepage() {
  return (
    <div>
      <h1>Browse Recipes...</h1>
      <Link to="/recipes?category=Breakfast">Breakfast</Link>
      <Link to="/recipes?category=Lunch">Lunch</Link>
      <Link to="/recipes?category=Dinner">Dinner</Link>
      <Link to="/recipes?category=Dessarts">Dessarts</Link>
    </div>
  )
}

export default Homepage