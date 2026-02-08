
import { useState } from 'react';
import { logo } from '../assets/img'
import { FaBars, FaShoppingCart, FaTimes } from "react-icons/fa";
import { Link } from 'react-router';

const NavBar = () => {
  const [open , setOpen] = useState(false)
  const handleMenu = () =>{
    setOpen(!open)

  }
  return (
    //  <!-- Start Header NavBar -->
    <section id="header">
        <Link to ="#"> <img src={logo} alt="" /> </Link>
        
        <div>
            <ul id="navBar" className= {open ? "active" : ""}>
             <li><Link  className="active" to = "/">Home</Link></li>
             <li><Link  to ="/shop">Shop</Link></li>
             <li><Link  to ="/blog">Blog</Link></li>
             <li><Link  to ="/about">About</Link></li>
             <li><Link  to ="/contact">Contact</Link></li>
             <li><Link id="lg_bag" to="/cart"><i className="fa-sharp fa-solid fa-cart-shopping">
                <FaShoppingCart/></i></Link></li>

                
          <div id="close" onClick={() => setOpen(false)}>
            <FaTimes />
          </div>
        </ul>
      </div>

      <div id="mobil">
        <Link to="/cart">
          <FaShoppingCart />
        </Link>
   
        <div id="bar" onClick={handleMenu}>
          <FaBars />
        </div>
      </div>
    </section>
  );
};

export default NavBar;

