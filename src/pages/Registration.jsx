import React, { useState } from 'react';
import searchBG from '../assets/images/SearchBG.jpg';
import Header from './Header';
import Footer from './Footer';

const Registration = () => {
  const [msg,setMsg]=useState('');
  function result(e){
    e.preventDefault();
    setMsg('Registered Successfully')
  }
  return (
    <>

      <Header/>
      <div style={{ backgroundImage: `url(${searchBG})`, backgroundSize: "cover", backgroundPosition:'center', marginBottom: '25vh',display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', width:"100%", color: 'white', textAlign: 'center' }}>
          <div style={{marginTop:"15vw"}}>
            <h1 style={{color:'white'}}>Welcome to QTrip</h1>
            <p style={{color:'white'}}>Explore the world with fantastic places to venture around</p>
            <form className='signingForms'>   
          <h2 style={{color:"orange"}}>Registration</h2>
            <input type="email" placeholder="Enter email" onChange={(e)=>{localStorage.setItem("email",e.target.value)}}/>
          
            <input type="password" placeholder="Password" onChange={(e)=>{localStorage.setItem("password",e.target.value)}}/>
            <input type="password" placeholder="Confirm Password" onChange={(e)=>{localStorage.setItem("password",e.target.value)}}/>
        

        <button variant="primary" type="submit" onClick={result}>Submit</button>
        <p style={{color:'green'}}>{msg}</p>
        <p>Already have an account? <a href="/login">Login Now</a></p>
      </form>
          </div>
      </div>
      <Footer/>
    </>
  );
}
export default Registration;