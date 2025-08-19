import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <Container>
        <Row className="justify-content-center">
          <Col xl={8} lg={10} className="text-center">
            <div className="hero-badge mb-4">Innovating Since 2024</div>
            <h1 className="hero-title">
              <span className="gradient-text">Transformative</span> Software Solutions
            </h1>
            <p className="hero-subtitle">
              We architect custom software that drives efficiency, scales businesses, 
              and delivers measurable results through cutting-edge technology.
            </p>
            <div className="hero-buttons">
              <Button variant="primary" size="lg" className="me-3">
                Explore Solutions
              </Button>
              <Button variant="outline-dark" size="lg">
                Speak With Our Team
              </Button>
            </div>
            
            <div className="hero-features mt-5">
              <Row className="g-4">
                <Col md={4}>
                  <div className="feature-card">
                    <div className="feature-icon">✓</div>
                    <h4>Custom Development</h4>
                    <p>Tailored solutions for your unique business needs</p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="feature-card">
                    <div className="feature-icon">✓</div>
                    <h4>Cloud Expertise</h4>
                    <p>Scalable infrastructure for growing businesses</p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="feature-card">
                    <div className="feature-icon">✓</div>
                    <h4>Data Security</h4>
                    <p>Enterprise-grade protection for your assets</p>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;