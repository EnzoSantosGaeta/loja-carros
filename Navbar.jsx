import { Link } from "react-router-dom";
import { Car } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          <Car size={20} />
          <span>Calculadora Auto</span>
        </div>
        <div className="navbar-right">
          <Link to="/">CALC</Link>
          <Link to="/sobre">SOBRE</Link>
        </div>
      </div>
    </header>
  );
}
