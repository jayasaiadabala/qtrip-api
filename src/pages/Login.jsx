import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import searchBG from '../assets/images/SearchBG.jpg';
import Header from './Header';
import Footer from './Footer';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === localStorage.getItem("email") && password === localStorage.getItem("password")) {
      setResponse("Login Successful");
      
    } else {
      setResponse("Login Failed");
    }
    
  }
  return (
    <>
      <Header/>
      <div style={{ backgroundImage: `url(${searchBG})`, backgroundSize: "cover", backgroundPosition:'center', marginBottom: '25vh',display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', width:"100%", color: 'white', textAlign: 'center' }}>
        <div style={{marginTop:"15vw"}}>
          <h1 style={{color:'white'}}>Welcome to QTrip</h1>
          <p style={{color:'white'}}>Explore the world with fantastic places to venture around</p>
          <form className='signingForms'>
            <h2 style={{color:'orange'}} >Login</h2>
            <input type="email" placeholder="Enter email" onChange={(e)=>{setEmail(e.target.value)}}/>
            <input type="password" placeholder="Password" onChange={(e)=>{setPassword(e.target.value)}}/>
            <button type="submit" onClick={handleSubmit} style={{color:'white'}}>Login to QTrip</button>
            <p style={{color:'green'}}>{response}</p>
            <p>Don't you have an account? <a href="/registration">Register Now</a></p>
          </form>
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default Login;