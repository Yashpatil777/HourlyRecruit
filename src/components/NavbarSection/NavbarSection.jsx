import React from "react";
import { Button } from "react-bootstrap";

const NavbarSection = () => {
  return (
    <nav className="d-flex justify-content-between align-items-center p-3 shadow-sm bg-white">
      <h4 className="m-0">HourlyRecruit</h4>
      <div>
        <Button variant="primary" className="me-2">Hire Now</Button>
        <Button variant="outline-primary">Book Free Call</Button>
      </div>
    </nav>
  );
};

export default NavbarSection;