import React, { use } from 'react';
import { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

const AdventuresCards = () => {

    let loc = useLocation();
    const city = loc.state;
    const [adventures, setAdventures] = useState([]);
    useEffect(() => {
        fetch(`https://content-qtripdynamic-qa-backend.azurewebsites.net//api/v1/adventures?city=${city}`)
            .then((response) => response.json())
            .then((data) => {
                setAdventures(data);
                console.log(data);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
        })}, [city]);
    const navigate = useNavigate();
    return (

        <>
            <Header />
            <div className="adventures-cards" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', margin: '50px' }}>
                {adventures.map((adventure) => (
                    <Card key={adventure.id} 
                    onClick={()=>{
                        navigate("/explore", {state: adventure.id})
                    }}
                    style={{ width: '18rem', margin: '10px', padding: '0px', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer' }}>
                    <Card.Img variant="top" src={adventure.image} />

                    <Card.ImgOverlay>
                        <Card.Title style={{ color: 'white', backgroundColor: 'orange', padding: '10px', borderRadius:"20px" }}>{adventure.category}</Card.Title>
                    </Card.ImgOverlay>

                    <Card.Body>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Card.Title>{adventure.name}</Card.Title>
                        <Card.Text>₹{adventure.costPerHead}</Card.Text>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Card.Title>Duration</Card.Title>
                        <Card.Text>{adventure.duration} hHours</Card.Text>
                    </div>                    
                </Card.Body>
                </Card>
                ))}
            </div>
            <Footer/>
        </>
    );
}
export default AdventuresCards;