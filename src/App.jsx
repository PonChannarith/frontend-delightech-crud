import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./page/home/Home";
import Category from "./page/category/Category";
import Product from "./page/product/Product";
import AboutUs from "./page/about-us/AboutUs";
import Login from "./page/auth/Login";
import Register from "./page/auth/Register";
import Error from "./page/error-page/Error";
import { AuthProvider } from "./context/AuthContext"; 
import "./App.css";
const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/product" element={<Product />} />
          <Route path="/about-us" element={<AboutUs />} />
        </Route>
        <Route path="*" element={<Error />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;
