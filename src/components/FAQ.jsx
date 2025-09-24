import React, { useState } from "react";
import "./FAQ.css";

const faqs = [
  { q: "How do online classes work?", a: "All classes are held on Zoom or Google Meet." },
  { q: "Do you give certificates?", a: "Yes, certificates are provided after completion." },
  { q: "Do I need a computer?", a: "A computer is recommended, but a phone or tablet can work too." }
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = index => setOpenIndex(openIndex === index ? null : index);

  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqs.map((item, index) => (
          <div key={index} className="faq-item">
            <div className="question" onClick={() => toggle(index)}>
              {item.q}
            </div>
            {openIndex === index && <div className="answer">{item.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
