import React from 'react'
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from 'react-bootstrap/Card';


const SearchedCards = () => {
    
    const citySearch = sessionStorage.getItem("city") ? sessionStorage.getItem("city")  : "ertyuiop";
     const [cities, setCities] = useState([]);
        useEffect(() => {
            fetch('https://content-qtripdynamic-qa-backend.azurewebsites.net//api/v1/cities')
                .then((response) => response.json())
                .then((data) => {
                    setCities(data);
                })
                .catch((error) => {
                    console.error('Error fetching data:', error);
                });
        })
    const navigate = useNavigate();

  return (
    <div className="searched-cards" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', margin: '50px' }}>
        
        {cities.map((city) => {
            if (city.city.toLowerCase().includes(citySearch.toLowerCase())) {
                return (
                    <Card className="bg-white text-white" key={city.id}
                    onClick={()=>navigate("/adventures",{state:city.id})}
                    style={{ width: '18rem', margin: '10px',padding: '0px', borderRadius: '10px', overflow: 'hidden',cursor: 'pointer' }}>
                    <Card.Img src={city.image} alt="Card image" style={{height: "100%"}}/>
                    <Card.ImgOverlay>
                        <Card.Title><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>{city.city}</Card.Title>
                        <Card.Text>{city.description}</Card.Text>
                    </Card.ImgOverlay>
                    </Card>
                )
            }
        })}
        
    </div>
  );
}

export default SearchedCards;