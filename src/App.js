import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Executives from "./components/Executives";
import Register from "./components/Register";
import Login from "./components/Login";
import Profile from "./components/Profile";
import Footer from "./components/Footer";
import { animateSections } from "./scrollAnimation";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    animateSections();
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogin = (loggedInUser, token) => {
    setUser(loggedInUser);
    localStorage.setItem("user", JSON.stringify(loggedInUser));
    localStorage.setItem("token", token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <div className="App">
      <Header />

      
      <div id="hero">
        <Hero />
      </div>

      
      <div id="about">
        <About />
      </div>

      
      <div id="executives">
        <Executives />
      </div>

      {!user ? (
        <>
          
          <div id="register">
            <Register />
          </div>

          
          <div id="login">
            <Login onLogin={handleLogin} />
          </div>
        </>
      ) : (
        <>
          
          <div id="profile">
            <Profile user={user} />
          </div>

          <button
            onClick={handleLogout}
            style={{ margin: "20px", padding: "10px 20px" }}
          >
            Logout
          </button>
        </>
      )}

      <Footer />
    </div>
  );
}

export default App;
