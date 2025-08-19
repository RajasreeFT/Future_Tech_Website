import React from 'react';


import './OlCircleCards.css'; // We'll create this CSS file next
import { FaBicycle, FaBus, FaCar, FaHelicopter, FaPlane, FaRocket } from 'react-icons/fa';

const OlCircleCards = () => {
  const steps = [
    { icon: FaBicycle, title: "Step 1", description: "Reuirement Analysis" },
    { icon: FaCar, title: "Step 2", description: "UI/UX Design" },
    { icon: FaHelicopter, title: "Step 3", description: "Agile Development" },
    { icon: FaPlane, title: "Step 4", description: "QA Testing" },
    { icon: FaRocket, title: "Step 5", description: "Deployment" },
    { icon: FaBus, title: "Step 6", description: "Ongoing Support" }
  ];

  const accentColors = [
    '#b8df4e',
    '#4cbccb',
    '#7197d3',
    '#ae78cb',
    '#7dc7a4',
    '#f078c2'
  ];

  return (
    <div className="ol-circle-cards-container">
      <h1>Our Process</h1>
      <ol className="steps-list">
        {steps.map((step, index) => (
          <li 
            key={index}
            style={{ '--accent-color': accentColors[index % accentColors.length] }}
          >
            <div className="icon">
              
            </div>
            <div className="title">{step.title}</div>
            <div className="descr">{step.description}</div>
          </li>
        ))}
      </ol>
      
    </div>
  );
};

export default OlCircleCards;