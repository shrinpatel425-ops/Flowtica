import React, { useState, useRef, useEffect } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import Resources from "../Pages/Resources";
import About from "../Pages/About";

function Navbar() {
  const [openResources, setOpenResources] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);
  const menuRef = useRef();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenResources(false);
        setOpenAbout(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar-wrapper" ref={menuRef}>
      <div className="navbar">
        <div className="logo">⚡ flowtica</div>

        <div className="nav-links">

          {/* ABOUT DROPDOWN */}
          <div
            className="nav-item"
            onClick={() => {
              setOpenAbout(!openAbout);
              setOpenResources(false);
            }}
          >
            About ▾
          </div>

          {/* RESOURCES DROPDOWN */}
          <div
            className="nav-item"
            onClick={() => {
              setOpenResources(!openResources);
              setOpenAbout(false);
            }}
          >
            Resources ▾
          </div>

          <Link to="/pricing">Pricing</Link>
        </div>

        <Link to="/start-free" className="start-btn">
          Start Free
        </Link>
      </div>

      {/* ABOUT DROPDOWN CONTENT */}
      {openAbout && (
        <div className="dropdown">
          <About />
        </div>
      )}

      {/* RESOURCES DROPDOWN CONTENT */}
      {openResources && (
        <Resources open={openResources} setOpen={setOpenResources} />
      )}
    </header>
  );
}

export default Navbar;