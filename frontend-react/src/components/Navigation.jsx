import React from 'react';
import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/add-exercise">Create Exercise</NavLink>
    </nav>
  );
}

export default Navigation;