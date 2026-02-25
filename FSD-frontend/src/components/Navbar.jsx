import {Link, NavLink} from 'react-router-dom';

function Navbar () {
  return (
    <nav style={{display : "flex", gap :"20px", justifyContent:"Center", alignItems : "flex-start"}}>
      <NavLink to="/api/auth/login" end >Login</NavLink>
    </nav>
  );
}

export default Navbar;