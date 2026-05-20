import React from "react";

function Header() {
  return (
    <header className="header">
      <h1>ShopEasy</h1>

      <nav>
        <ul className="nav-links">
          <li>Home</li>
          <li>Products</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;