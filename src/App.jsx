import React,{useEffect} from 'react';
import './App.css';
import Home from'./Components/Home';
import Products from './Components/Products';
import About from './Components/About';
import Contact from './Components/Contact';
import Book  from  './Components/Book';
import  Login  from  './Components/Login';
import  Sign  from  './Components/Sign';
import { HashRouter,Routes,Route } from 'react-router-dom';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import { useState } from 'react';
function App() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      
       <HashRouter><Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/Products" element={<Products/>}/>
         <Route path="/About" element={<About/>}/>
         <Route path="/Contact" element={<Contact/>}/>
          <Route path="/Book" element={<Book/>}/>
         <Route path="/Login" element={<Login/>}/>
       
          <Route path="/Sign" element={<Sign/>}/>
      </Routes></HashRouter>

    </>
  );
}

export default App;