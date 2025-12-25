import React from "react";

const HowItWorks = () => {
  const steps = [
    "Share requirements",
    "Get profiles within 24 hours",
    "Approve & start work",
    "Pay hourly, track progress"
  ];

  return (
    <div className="container how-card text-center py-4">
      <h3>How It Works</h3>
      <div className="row mt-4">
        {steps.map((step, index) => (
          <div key={index} className="col-md-3">
            <div className="p-3 bg-light rounded shadow-sm">
              <strong>{index + 1}</strong><br />
              {step}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;