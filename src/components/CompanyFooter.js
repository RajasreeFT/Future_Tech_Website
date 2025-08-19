import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Footer.css'; // We'll create this CSS file next
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaMarker, FaTwitter } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa6';
import image from '../assets/images/logo8.png'

const CompanyFooter = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-4">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase mb-4">Rajasree FutureTech</h5>
            <img className='rounded-circle' src={image} style={{height: "40%", width: "30%"}}/>
            
            <div className="social-links mt-4">
              <a href="https://facebook.com" className="me-3"><FaInstagram color='red'/></a>
              <a href="https://twitter.com" className="me-3"><FaTwitter color='skyblue'/></a>
              <a href="https://linkedin.com" className="me-3"><FaLinkedin color='#0077B5'/></a>
              <a href="https://github.com" className="me-3"><FaGithub color='white'/></a>
            </div>
          </Col>
          
          <Col lg={2} md={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-white-50">Home</Link></li>
              <li className="mb-2"><Link to="/services" className="text-white-50">Services</Link></li>
              <li className="mb-2"><Link to="/products" className="text-white-50">Products</Link></li>
              <li className="mb-2"><Link to="/about" className="text-white-50">About Us</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-white-50">Contact</Link></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase mb-4">Services</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/services/web-development" className="text-white-50">Web Development</Link></li>
              <li className="mb-2"><Link to="/services/mobile-apps" className="text-white-50">Mobile Apps</Link></li>
              <li className="mb-2"><Link to="/services/cloud-solutions" className="text-white-50">Cloud Solutions</Link></li>
              <li className="mb-2"><Link to="/services/ai-ml" className="text-white-50">AI & ML</Link></li>
              <li className="mb-2"><Link to="/services/consulting" className="text-white-50">IT Consulting</Link></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase mb-4">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><FaMarker/> 123 Tech Street, Silicon Valley, CA</li>
              <li className="mb-2"><FaPhone/> +1 (555) 123-4567</li>
              <li className="mb-2"><FaEnvelope/> info@techsolutions.com</li>
            </ul>
          </Col>
        </Row>
        
        <hr className="my-4 bg-secondary" />
        
        <Row>
          <Col md={6} className="text-center text-md-start">
            <p className="mb-0">&copy; {new Date().getFullYear()} TechSolutions. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <p className="mb-0">
              <Link to="/privacy" className="text-white-50 me-3">Privacy Policy</Link>
              <Link to="/terms" className="text-white-50">Terms of Service</Link>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default CompanyFooter;