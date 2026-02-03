import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

const Footer = () => {
    return (
        <>
            <Navbar bg="light" data-bs-theme="light" >
                <Container>
                <Nav className="me-auto" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <p>© QTrip 2022</p>
                </Nav>
                </Container>
            </Navbar>
        
        </>
    );
}

export default Footer;