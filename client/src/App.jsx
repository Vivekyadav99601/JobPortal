import React from "react";
import { BrowserRouter, Routes , Route } from "react-router-dom";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Contact from "./pages/Contact";

const App =()=>{
  return(
    <>
  
  <BrowserRouter>

  <Navbar/>
  <Routes>
    <Route path="/about" element={<About/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/contact" element={<Contact/>} />
  </Routes>
  </BrowserRouter>

    </>
  )
}
export default App;