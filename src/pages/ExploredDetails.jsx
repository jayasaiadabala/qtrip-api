import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';

import Carousel from 'react-bootstrap/Carousel';
import Footer from './Footer';

const ExploredDetails = () => {

    const loc = useLocation();
    const adventureId = loc.state;
    const [adventureDetails, setAdventureDetails] = useState({});
    const [adventureImages, setAdventureImages] = useState([]);
    useEffect(() => {
        fetch(`https://content-qtripdynamic-qa-backend.azurewebsites.net//api/v1/adventures/detail?adventure=${adventureId}`)
            .then((response) => response.json())
            .then((data) => {
                setAdventureDetails(data);
                setAdventureImages(data.images);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
            });
    }, []);
    return (
        <>
            <Header />
            <div className="explored-details" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h1>{adventureDetails.name}</h1>
                <p>{adventureDetails.subtitle}</p>
                <Carousel style={{ height: "60vh" }}>
                    {adventureImages.map((image, index) => (
                        <Carousel.Item key={index}>
                            <img src={image} alt={`Adventure ${index}`} style={{ width: '100%', height: '60vh', objectFit: 'cover' }} />
                        </Carousel.Item>
                    ))}
                </Carousel>

                <h2>About the experience</h2>
                <p>{adventureDetails.content}</p>
            </div>
            <Footer/>
        </>
    );
}

export default ExploredDetails;