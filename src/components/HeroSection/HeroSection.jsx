import React from "react";
import { Button } from "react-bootstrap";


const HeroSection = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h1>Hire Developers & Test Engineers By the Hour</h1>
          <p className="text-muted">
            Get pre-vetted developers, programmers, and testers when you need them.
            Pay hourly, scale instantly.
          </p>

          <Button variant="primary" className="me-2">Hire Now</Button>
          <Button variant="outline-primary">Book Free Call</Button>
        </div>

        <div className="col-md-6 text-center">
          
        </div>
      </div>
    </div>
  );
};

export default HeroSection;