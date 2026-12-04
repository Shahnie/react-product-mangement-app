import React, { createContext, useEffect } from 'react'
import Login from './components/login/Login'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddProducts from './components/login/home/AddProducts';
import EditProducts from './components/login/home/EditProducts';
import { useState } from 'react';
import Home from './components/login/home/Home';
import axios from 'axios';
import NavBar from './components/login/home/NavBar';
import ProtectedRoute from './components/login/home/Protected-routes';

export const productContext = createContext();

function App() {
  const [product, setproduct] = useState([]);
  const [editProduct, seteditProduct] = useState([])
  const [search, setSearch] = useState("");
  const [submitSearch, setSubmitSearch] = useState("");

   useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setproduct(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <BrowserRouter>
    <productContext.Provider value={{product,setproduct,editProduct,seteditProduct,search,setSearch,submitSearch,setSubmitSearch}}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/NavBar" element={<ProtectedRoute><NavBar/></ProtectedRoute>} />
        <Route path="/Home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/AddProducts" element={<ProtectedRoute><AddProducts /></ProtectedRoute>} />
        <Route path="/EditProducts" element={<ProtectedRoute><EditProducts /></ProtectedRoute>} />
      </Routes>
      </productContext.Provider>
    </BrowserRouter>

  );
}

export default App