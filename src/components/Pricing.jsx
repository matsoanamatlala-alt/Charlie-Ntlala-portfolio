import React from "react";
import "./Pricing.css";

const plans = [
  { name: "Basic", price: "M100", features: ["2 Lessons/week", "Email Support"] },
  { name: "Standard", price: "M250", features: ["3 Lessons/week", "Assignments", "Priority Support"] },
  { name: "Premium", price: "M500", features: ["5 Lessons/week", "Projects", "Certificates"] }
];

function Pricing() {
  return (
    <section className="pricing">
      <h2>Pricing Plans</h2>
      <div className="pricing-container">
        {plans.map((plan, index) => (
          <div key={index} className="pricing-card">
            <h3>{plan.name}</h3>
            <p className="price">{plan.price}</p>
            <ul>
              {plan.features.map((feat, i) => <li key={i}>{feat}</li>)}
            </ul>
            <button>Choose Plan</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
