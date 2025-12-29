import React from "react";
import "./Navbar.css";
import JD_icon from "../../assets/JD-icon.png";

const Navbar = () => {
  return (
    <header className="nav">
      <div className="nav__logo">
        JavaDojo<span className="nav__logo-accent">().js</span>
      </div>
      <div className="nav__icon">
        <img src={JD_icon} alt="" />
      </div>

      <nav className="nav__links">
        <button className="nav__btn">Home</button>
        <button className="nav__btn">Playground</button>
        <button className="nav__btn">Challenges</button>
      </nav>
    </header>
  );
};

export default Navbar;
