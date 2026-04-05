import React from "react";
import "./Navbar.css"

function Navbar(){
    return (
      <>
        <nav className="nav">
          <div className="logo">
            <h1>Rose Aura</h1>
            {/* <img src="https://imageprompt.io/images/mini-res/split/e0a6822e832cc22c04-Luxury_Perfume_Brand_Logo_Design-3-mini.webp" alt=""/> */}
            {/* <img src="https://static.vecteezy.com/system/resources/previews/016/664/881/non_2x/perfume-logo-illustration-symbol-design-vector.jpg" alt=""/> */}
          </div>

          <ul className="nav-links">
            <li>
              <a href="">Home</a>
            </li>
            <li>
              <a href="">Gallary</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
            <li>
              <a href="">About</a>
            </li>
          </ul>
        </nav>
      </>
    );
}

export default Navbar;