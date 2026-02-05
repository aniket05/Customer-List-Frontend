//import logo from './logo.svg';
import './App.css';
import React, { Component }  from 'react';
import Home from './components/Home';
import Customers from './components/Customers';
import About from './components/About';
import {   BrowserRouter, Routes, Route} from 'react-router-dom';
import Login from './components/Login';
import { CheckTokenExpired } from './utils/authUtility';
function App() {
  const auth = CheckTokenExpired();
    

  return (
    <BrowserRouter>
    <div className="App">
    
      <Routes>
      <Route path="/home"  element={<Home  hometitle={"Introduction"} />}/>
      <Route path="/customers"  element={<Customers/>}/> 
      <Route path="/"  element={<About/>}/>
      <Route path="/login"  element={<Login  />}/>
      </Routes>
    </div>
   </BrowserRouter>
  );
}

export default App;
