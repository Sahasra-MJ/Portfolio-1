import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Intro from "./components/Intro/Intro";
import About from "./components/About/About";
import Skill from "./components/Skills/Skill";
import Projects from "./components/Projects/projects";
import Experience from "./components/Experience/Experience";
import Contact from "./components/Contact/Contact";
import "./App.css";

function App() {
  // Dark mode
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  // Active component
  const [activeComponent, setActiveComponent] = useState("intro");

  // Permissions for conditional navigation
  const [permissions, setPermissions] = useState({
    intro: true,
    about:true,      // change tofalse to block About
    skills: false,
    projects: true,
    experience:true,
    contact:true,
  });

  // Apply dark mode
  useEffect(() => {
    if (darkMode) document.body.setAttribute("data-theme", "dark");
    else document.body.removeAttribute("data-theme","light");

    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Conditional component switch
  const handleComponentChange = (component) => {
    if (permissions[component]) {
      setActiveComponent(component);
    } else {
      console.log(`Navigation to ${component} is blocked!`);
    }
  };

  // Render active component
  const renderComponent = () => {
    switch (activeComponent) {
      case "intro":
        return <Intro setActiveComponent={handleComponentChange} permissions={permissions} />;
      case "about":
        return <About setActiveComponent={handleComponentChange} permissions={permissions} />;
      case "skills":
        return <Skill setActiveComponent={handleComponentChange} permissions={permissions} />;
      case "projects":
        return <Projects setActiveComponent={handleComponentChange} permissions={permissions} />;
      case "experience":
        return <Experience setActiveComponent={handleComponentChange} permissions={permissions} />;
      case "contact":
        return <Contact setActiveComponent={handleComponentChange} permissions={permissions} />;
      default:
        return <Intro setActiveComponent={handleComponentChange} permissions={permissions} />;
    }
  };

  return (
    <div>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeComponent={activeComponent}
        setActiveComponent={handleComponentChange}
        permissions={permissions} // pass permissions to Navbar
      />

      <main>{renderComponent()}</main>
    </div>
  );
}

export default App;
