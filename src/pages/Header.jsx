import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    return (
        <>
            <Navbar bg="light" data-bs-theme="light" >
                <Container>
                <Nav className="me-auto" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <Navbar.Brand href="/">Qtrip</Navbar.Brand>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <Nav.Link onClick={()=>navigate("/")} >Home</Nav.Link>
                        <Nav.Link onClick={()=>navigate("/reaservations")} >Reservations</Nav.Link>
                        <Nav.Link onClick={()=>navigate("/login")} style={{color:"orange"}}><b>Login Here</b></Nav.Link>
                        <Nav.Link onClick={()=>navigate("/registration")} style={{backgroundColor:"orange",color:"white", borderRadius:"10px"}}><b>Register</b></Nav.Link>
                    </div>
                </Nav>
                </Container>
            </Navbar>
        
        </>
    );
}

export default Header;