import React from "react";

const WhyHourlyRecruit = () => {
  const left = [
    "No long-term lock-ins",
    "Pre-vetted talent",
    "Flexible scale-up/down"
  ];

  const right = [
    "Startups needing fast developers",
    "Agencies needing hourly resources",
    "Product companies requiring flexible QA"
  ];

  return (
    <div className="container  py-4">
      <h3 className="text-center mb-4">Why HourlyRecruit?</h3>

      <div className="row ">
        <div className="col-md-6 check-item">
          {left.map((item, i) => (
            <p key={i}>✔ {item}</p>
          ))}
        </div>
        <div className="col-md-6 .check-item">
          {right.map((item, i) => (
            <p key={i}>✔ {item}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyHourlyRecruit;