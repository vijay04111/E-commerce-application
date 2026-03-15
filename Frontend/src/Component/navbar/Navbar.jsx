import { Link } from "react-router-dom";
import "./Navbar.css";
import navLogo from "../Assets/Admin_Assets/nav-logo.png";
import { useContext } from "react";
import { ShopContext } from "../../Context/ShopContext";


function Navbar() {
  const {getTotalCartItems} = useContext(ShopContext)

  return <>
    <nav className="navbar navbar-expand-lg shopper-navbar">
      <div className="container-fluid px-4">

        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img src={navLogo} alt="Shopper Logo" className="logo-img" />
        </Link>


        {/* Right side (Login + Cart always visible) */}
          <div className="d-flex align-items-center order-lg-2 right-actions">
            {localStorage.getItem('auth-token')
            ?<button  className="btn login-btn me-3" onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</button>
            :<Link to="/login" className="btn login-btn me-3">Login</Link>
}

          <Link to="/cart" className="cart-icon">
            <i className="bi bi-cart4"></i>
            <span className="cart-badge">{getTotalCartItems()}</span>
          </Link>

          <button className="navbar-toggler ms-2" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto shopper-menu">
            <li className="nav-item"><Link to="/" className="nav-link active-link">Shop</Link></li>
            <li className="nav-item"><Link to="/mens" className="nav-link">Men</Link></li>
            <li className="nav-item"><Link to="/womens" className="nav-link">Women</Link></li>
            <li className="nav-item"><Link to="/kids" className="nav-link">Kids</Link></li>
          </ul>
        </div>

      </div>
    </nav>

    
 </>
}

export default Navbar;
