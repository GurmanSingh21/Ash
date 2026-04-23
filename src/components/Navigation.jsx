import { useState } from "react";

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="heart-icon">❤️</span> For You
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <li className="nav-item">
            <a href="#home" className="nav-link">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="#memories" className="nav-link">
              Our Memories
            </a>
          </li>
          <li className="nav-item">
            <a href="#why" className="nav-link">
              Why You?
            </a>
          </li>
          <li className="nav-item">
            <a href="#question" className="nav-link">
              A Special Question
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
