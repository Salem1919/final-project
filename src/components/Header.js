import React, { useEffect, useState } from "react";
import "./Header.css";

function Header() {
  const mottoText = "Motto: Together we can secure ICT";
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const typingSpeed = 100;
    const pauseTime = 2000;

    const typeLoop = () => {
      setDisplayedText(mottoText.slice(0, index + 1));
      index++;
      if (index <= mottoText.length) {
        setTimeout(typeLoop, typingSpeed);
      } else {
        setTimeout(() => {
          index = 0;
          setDisplayedText("");
          typeLoop();
        }, pauseTime);
      }
    };

    typeLoop();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <div className="logo-motto">
        <img src="/images/ugcc.png" alt="UGCC Logo" className="logo" />
        <span className="motto">{displayedText}</span>
      </div>
      <nav className="nav">
        <span className="nav-link" onClick={() => scrollToSection("hero")}>
          Home
        </span>
        <span className="nav-link" onClick={() => scrollToSection("about")}>
          About
        </span>
        <span className="nav-link" onClick={() => scrollToSection("executives")}>
          Executives
        </span>
        <span className="nav-link" onClick={() => scrollToSection("register")}>
          Join
        </span>
        <span className="nav-link" onClick={() => scrollToSection("login")}>
          Login
        </span>
      </nav>
    </header>
  );
}

export default Header;
