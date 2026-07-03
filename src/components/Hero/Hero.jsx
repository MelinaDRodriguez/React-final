import "./Hero.css";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <div className="hero">
      <h2>Let's Race</h2>
      <p>Hot wheels y accesorios</p>
      <Link to="/productos" className="hero-btn">Ver Stock Disponible</Link>
    </div>
  );
};