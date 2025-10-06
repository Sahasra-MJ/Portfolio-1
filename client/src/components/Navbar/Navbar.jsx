import React from "react";
import "./Navbar.css";

const Navbar = ({ darkMode, setDarkMode, activeComponent, setActiveComponent, permissions }) => {
  const links = [
    { key: "intro", label: "Home" },
    { key: "about", label: "About" },
    { key: "skills", label: "Skills" },
    { key: "projects", label: "Projects" },
    { key: "experience", label: "Experience" },
    { key: "contact", label: "Contact" },
  ];

  return (
    <nav className="glass-navbar">
      <div className="logo">Sahasra</div>
      <ul className="nav-links">
        {links.map((link) => (
          <li key={link.key}>
            <button
              className={activeComponent === link.key ? "active" : ""}
              onClick={() => {
                if (permissions?.[link.key]) {
                  setActiveComponent(link.key);
                } else {
                  console.log(`Navigation to ${link.key} is blocked!`);
                }
              }}
              disabled={!permissions?.[link.key]}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      <button
        className="dark-mode-toggle"
        onClick={() => setDarkMode(!darkMode)}
        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        {darkMode ? "🌞" : "🌙"}
      </button>
    </nav>
  );
};

export default Navbar;
