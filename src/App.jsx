import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from './pages/Home'
import Header from './pages/Header'
import AdventuresCards from './pages/AdventuresCards'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Error from './pages/Error'
import { Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Registration from './pages/Registration'
import ExploredDetails from './pages/ExploredDetails'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/adventures" element={<AdventuresCards />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/registration" element={<Registration/>} />
          <Route path="/explore" element={<ExploredDetails />} />Z
          <Route path="/pagenotfound" element={<Error/>} />
          <Route path="*" element={<Navigate to={'/pagenotfound'}/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
