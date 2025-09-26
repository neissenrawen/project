import React from 'react'
import { Link } from 'react-router-dom'
import {link} from 'bootstrap'

const Navbar = () => {
  return (
  /*  <div>
      <Link to="/">Home</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </div>
  )*/

 <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarTogglerDemo01">
      
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <Link to="/login">Login</Link>
        </li>
        <li class="nav-item">
          <Link to="/register">Register</Link>
         
        </li>
      </ul>
     
    </div>
  </div>
</nav>
  )
}
export default Navbar
