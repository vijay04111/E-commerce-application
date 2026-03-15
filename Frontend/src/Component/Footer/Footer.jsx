import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/Frontend_Assets/logo_big.png'
import instagram_icon from '../Assets/Frontend_Assets/instagram_icon.png'
import pintester_icon from '../Assets/Frontend_Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/Frontend_Assets/whatsapp_icon.png'
import { Link } from 'react-router-dom'
function Footer() {
  return <>
  <div className="footer">
        <div className="footer-logo">
            <img src={footer_logo} alt="" />
            <p>SHOPER</p>
        </div>
        <ul className="footer-links">
            
            <li ><Link to='/company' className="nav-link active-link">Company</Link></li>
            <li ><Link to='/product' className="nav-link active-link">Product</Link></li>
            <li ><Link to='/office' className="nav-link active-link">Offices</Link></li>
            <li ><Link to='/company' className="nav-link active-link">About</Link></li>
            <li ><Link to='/contact' className="nav-link active-link">Contact</Link></li>
        </ul>
        <div className="footer-social-icon">
            <div className="footer-icons-container">
                <img src={instagram_icon} alt="" />
            </div>
            <div className="footer-icons-container">
                <img src={pintester_icon} alt="" />
            </div>
            <div className="footer-icons-container">
                <img src={whatsapp_icon} alt="" />
            </div>
        </div>
        <div className="footer-copyright">
            <hr />
            <p>Copyright @ 2023 - All Right reserved.</p>
        </div>
  </div>
  </>
}

export default Footer
