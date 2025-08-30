import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import logo_img from '../../../assets/images/logo-img.png'
import { NavLink } from 'react-router-dom';

export const WebHeader = () => {
  return (
    <Navbar expand="lg" variant="dark" className="web-navbar fixed-top">
      <Container>
        <Navbar.Brand href="/" className="web-navbar-brand">
          <img
            src={logo_img}
            alt="bonjoy-logo"
            className="logo-img"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto navbar-container">
            <NavLink to="/" className={({ isActive }) => isActive ? "web-nav-link active-link" : "web-nav-link"}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "web-nav-link active-link" : "web-nav-link"}>About</NavLink>
            <NavLink to="/services" className={({ isActive }) => isActive ? "web-nav-link active-link" : "web-nav-link"}>Services</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "web-nav-link active-link" : "web-nav-link"}>Contact</NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
