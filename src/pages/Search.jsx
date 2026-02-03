import React from 'react';
import searchBG from '../assets/images/SearchBG.jpg';
import { useNavigate } from 'react-router-dom';

const Search = () => {

    const navigate = useNavigate();
  return (
    <div id="search" style={{ backgroundImage: `url(${searchBG})`, backgroundSize: "cover", backgroundPosition:'center' ,display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', width:"100%", color: 'white', textAlign: 'center' }}>
        <div style={{ width:"100%", padding: '20px', borderRadius: '10px' }}>
            <h1>Welcome to QTrip</h1>
            <p>Explore the world with fantastic places to venture around</p>
            <form>
                <input type="text" placeholder="Search a city"
                onChange={(e)=>{sessionStorage.setItem("city",e.target.value)}}
               
                style={{width:"60%",height:"3vw",borderRadius:"0.5vw", border:"none", outline:"none"}}/>
            </form>
        </div>
    </div>
  );
}

export default Search;