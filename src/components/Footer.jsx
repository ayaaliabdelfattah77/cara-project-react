
import { Link } from "react-router-dom";

import { app,  logo,  play,  y1 } from '../assets/img'
import { FaTwitter,FaInstagramSquare ,FaYoutube,FaPinterestSquare,FaFacebook} from "react-icons/fa";


const Footer = () => {
  return (

    <footer className="section-p1 ">
        <div className="col">
            <img className="logo" src={logo} alt=""/>
            <h4>Contacts</h4>
            <p><strong>Adress: </strong> 563 Welligntone Roas , Street,San Fransisco</p>
            <p><strong>Phone: </strong> +002 010 64 50 16 82 </p>
            <p><strong>Hours: </strong> 10:00 - 18:00 , Mon - Sat</p>

            <div className="folow">
                <h4>Follw Us </h4>
                <div className="icon">
                    <FaFacebook/>
                    <FaTwitter/>
                    <FaInstagramSquare/> 
                   <FaYoutube/>
                    <FaPinterestSquare/>
                </div>
            </div>
        </div>

        <div className="col">
            <h4>About</h4>
            <Link to="#">About Us</Link>
            <Link to="#">Delivery Information</Link>
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Terms & Condition</Link>
            <Link to="#">Contact Us</Link>
         </div>


         <div className="col">
            <h4>My Account</h4>
            <Link to="#">Sign In</Link>
            <Link to="#">View Cart</Link>
            <Link to="#">My Wishlist</Link>
            <Link to="#">Track My Order</Link>
            <Link to="#">Help</Link>
         </div>

         <div className="col install">
            <h4>Install App</h4>
            <p>From App Store Or Google Play</p>
            <div className="row">
                <img src={app} alt=""/>
                <img src={play} alt=""/>
            </div>
            <p>Secured Payment Gateways</p>
            <img src={y1} alt=""/>

         </div>

         <div className="copyRight">
            <p>@ 2022, Tech2 etc - HTML CSS ECOMMERCE TEMPLETS</p>
         </div>


    </footer>
  )
}

export default Footer