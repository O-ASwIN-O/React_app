import '../css/NavBar.css';
import {Link} from "react-router-dom"
function NavBar(){
    return(
    <nav className="nav-bar">
        <div className="navbar">
            <Link to="/">Movie App  </Link>
        <div className="navbar-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/Favorites" className="nav-link">Favorites</Link>
        </div>
        </div>
    </nav>
    )
}

export default NavBar