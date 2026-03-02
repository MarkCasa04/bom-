import React from "react";
import Navbar from "./components/ui/E-commerce/Navbar";
import Hero from "./components/ui/E-commerce/Hero";
import Categories from "./components/ui/E-commerce/Categories";
import Products from "./components/ui/E-commerce/Products";
import Deal from "./components/ui/E-commerce/Deal";
import Footer from "./components/ui/E-commerce/Footer";
import "./App.css"
export default function App() {
  return (
    <div className="App">
      <Navbar  />
      <Hero />
      <Categories />
      <Products />
      <Deal />
      <Footer />
    </div>
  );
}
