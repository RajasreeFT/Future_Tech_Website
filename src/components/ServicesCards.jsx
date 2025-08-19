import React from 'react';
import { FaCode, FaMobileAlt, FaGlobe, FaServer, FaPalette, FaBug, FaTools } from 'react-icons/fa';
import './ServicesCards.css';

const ServicesCards = () => {
  const services = [
    {
      icon: <FaCode size={40} />,
      title: "Custom Software Development",
      description: "Tailored software solutions designed to meet your unique business needs with scalable architecture."
    },
    {
      icon: <FaMobileAlt size={40} />,
      title: "Mobile App Development",
      description: "High-performance iOS & Android apps built with Flutter, React Native, or native technologies."
    },
    {
      icon: <FaGlobe size={40} />,
      title: "Web Application Development",
      description: "Modern, responsive web apps using React, Angular, or Vue.js with backend APIs."
    },
    {
      icon: <FaServer size={40} />,
      title: "DevOps & Cloud Infrastructure",
      description: "CI/CD pipelines, Kubernetes, Docker, AWS, Azure, and GCP for seamless deployments."
    },
    {
      icon: <FaPalette size={40} />,
      title: "UI/UX Design",
      description: "User-centered designs with Figma, Adobe XD, and prototyping for exceptional experiences."
    },
    {
      icon: <FaBug size={40} />,
      title: "Software Testing",
      description: "Automated & manual testing (QA) to ensure bug-free, secure, and high-performance software."
    },
    {
      icon: <FaTools size={40} />,
      title: "Maintenance & Support",
      description: "Ongoing updates, security patches, and 24/7 monitoring for long-term reliability."
    }
  ];

  return (
    <section className="services-section dark-theme">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">We deliver cutting-edge solutions to transform your business</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="card-icon">{service.icon}</div>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCards;