import React, { useState } from "react";
import "./Courses.css";
import webImg from "./assets/Website Development Company in UAE.jpg";
import basicsImg from "./assets/compterbasics.jpg";
import cyberImg from "./assets/cybersecurity.jpg";

const courses = [
  {
    name: "Web Development",
    price: 100,
    details: "Learn HTML, CSS, JavaScript, and React. Build real projects with guidance and support.",
    image: webImg,
  },
  {
    name: "Computer Basics",
    price: 50,
    details: "Learn Word, Excel, Internet, and Typing skills effectively. Perfect for beginners.",
    image: basicsImg,
  },
  {
    name: "Cybersecurity",
    price: 150,
    details: "Learn how to stay safe online, protect your accounts and data with real-world examples.",
    image: cyberImg,
  },
];

function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <section className="courses">
      <h2>My IT Classes</h2>
      <div className="courses-container">
        {courses.map((course, index) => (
          <div key={index} className="course-card">
            <img src={course.image} alt={course.name} />
            <h3>{course.name}</h3>
            <p>Price: M{course.price}</p>
            <button className="details-button" onClick={() => setSelectedCourse(course)}>
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {selectedCourse && (
        <div className="modal-overlay" onClick={() => setSelectedCourse(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <img src={selectedCourse.image} alt={selectedCourse.name} />
            <h3>{selectedCourse.name}</h3>
            <p>{selectedCourse.details}</p>
            <p className="modal-price">Price: M{selectedCourse.price}</p>
            <button
              className="modal-contact"
              onClick={() => {
                document.getElementById("contact-form").scrollIntoView({ behavior: "smooth" });
                setSelectedCourse(null);
              }}
            >
              Book Now
            </button>
            <span className="close-modal" onClick={() => setSelectedCourse(null)}>&times;</span>
          </div>
        </div>
      )}
    </section>
  );
}

export default Courses;
