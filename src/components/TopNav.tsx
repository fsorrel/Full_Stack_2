import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const TopNav: React.FC = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="md" className="topbar">
      <Container>
        <Navbar.Brand as={Link} to="/">Portfolio</Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Portfolio</Nav.Link>
            <Nav.Link as={Link} to="/tienda">Tienda LEVEL-UP GAMER</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default TopNav;
