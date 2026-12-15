
import { useState, useEffect } from "react";
import {
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Details from "./pages/Details";
import Brands from "./pages/Brands";
import Categories from "./pages/Categories";


import "./App.css";

function App() {

  const [cartCount, setCartCount] = useState(0);

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );
  useEffect(() => {
  document.body.className = theme;
}, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const addToCart = (quantity) => {
    setCartCount((prev) => prev + quantity);
    alert("Product added to cart successfully!");
  };

  return (
    <div className={`app ${theme}`}>

      <Navbar
        cartCount={cartCount}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="main-content">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/product/:id"
            element={<Details addToCart={addToCart} />}
          />

          <Route path="/brands" element={<Brands />} />

          <Route path="/categories" element={<Categories />} />

          <Route
            path="*"
            element={<h1 className="not-found">404 - Page Not Found</h1>}
          />

        </Routes>

      </main>

      <Footer />

    </div>
  );
}

export default App;
