import { Link } from "react-router-dom";
import logo from "../../assets/react.svg";
import { Nav } from "../Nav/Nav";

import "./Header.css";

export const Header = () => {
  return (
    <header>
      <div className="logo-container">
        <img src="/img/hotwheels.png" alt="logo" width="60" height="60" />
        <div className="logo-text">
          <span className="logo-top">Lets Race</span>
          <span className="logo-bottom">Store</span>
        </div>
      </div>
      <Nav />
    </header>
  );
};