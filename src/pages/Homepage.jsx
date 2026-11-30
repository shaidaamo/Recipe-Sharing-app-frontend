// import React from 'react'
// import { Link, useNavigate } from "react-router";
// import '../../public/css/style.css'
// function Homepage() {
//   return (
//     <div>
//       <h1>Browse Recipes...</h1>
//       <Link to="/recipes?category=Breakfast">Breakfast</Link>
//       <Link to="/recipes?category=Lunch">Lunch</Link>
//       <Link to="/recipes?category=Dinner">Dinner</Link>
//       <Link to="/recipes?category=Dessarts">Dessarts</Link>
//     </div>
//   )
// }

// export default Homepage


import React from 'react'
import { Link, useNavigate } from "react-router";
import '../../public/css/style.css'
import { useAuth } from "../context/AuthContext"
function Homepage() {
  const {user} = useAuth()
  return (
    
    <div id="homepage" className="homepage">
     
      <h1 id="homepage-title" className="homepage-title">What are we cooking today?</h1>
      <div id="category-list" className="category-list">
        <Link id="category-breakfast" className="category-card category-breakfast" to="/recipes?category=Breakfast">
          <img className="category-image" src="/images/image.png" alt="" />
          <span className="category-name">Breakfast</span>
        </Link>
        <Link id="category-lunch" className="category-card category-lunch" to="/recipes?category=Lunch">
          <img className="category-image" src="/images/lunch.jpg" alt="" />
          <span className="category-name">Lunch</span>
        </Link>
        <Link id="category-dinner" className="category-card category-dinner" to="/recipes?category=Dinner">
          <img className="category-image" src="/images/dinner.jpg" alt="" />
          <span className="category-name">Dinner</span>
        </Link>
        <Link id="category-desserts" className="category-card category-desserts" to="/recipes?category=Dessarts">
          <img className="category-image" src="/images/desserts.jpg" alt="" />
          <span className="category-name">Dessarts</span>
        </Link>
      </div>
    </div>
  )
}

export default Homepage