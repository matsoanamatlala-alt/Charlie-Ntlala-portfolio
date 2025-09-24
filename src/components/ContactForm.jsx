import React, { useState } from "react";
import "./ContactForm.css";

const courses = [
  { name: "Web Development" },
  { name: "Computer Basics" },
  { name: "Cybersecurity" }
];

const countryCodes = [
  { code: "+266", country: "Lesotho" },
  { code: "+27", country: "South Africa" },
  { code: "+1", country: "USA" },
  { code: "+44", country: "UK" }
];

const schedules = ["Morning", "Afternoon", "Evening"];

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", countryCode: "+266", message: "", schedule: "" });
  const [selectedCourses, setSelectedCourses] = useState([]);

  const handleCheckboxChange = course => {
    if (selectedCourses.includes(course)) {
      setSelectedCourses(selectedCourses.filter(c => c !== course));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert(
      `Thank you, ${form.name}!
Courses: ${selectedCourses.join(", ")}
Preferred Schedule: ${form.schedule}
Phone: ${form.countryCode} ${form.phone}
Message: ${form.message || "N/A"}`
    );
    setForm({ name: "", email: "", phone: "", countryCode: "+266", message: "", schedule: "" });
    setSelectedCourses([]);
  };

  return (
    <section className="contact">
      <h2>Book a Class</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />

        {/* Phone input with country code */}
        <div className="phone-group">
          <select
            value={form.countryCode}
            onChange={e => setForm({ ...form, countryCode: e.target.value })}
          >
            {countryCodes.map((c, index) => (
              <option key={index} value={c.code}>
                {c.country} ({c.code})
              </option>
            ))}
          </select>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            required
          />
        </div>

        {/* Courses */}
        <div className="checkbox-group">
          {courses.map((course, index) => (
            <label key={index}>
              <input
                type="checkbox"
                checked={selectedCourses.includes(course.name)}
                onChange={() => handleCheckboxChange(course.name)}
              />
              {course.name}
            </label>
          ))}
        </div>

        {/* Preferred Schedule */}
        <div className="schedule-group">
          <p>Select Preferred Schedule:</p>
          {schedules.map((slot, index) => (
            <label key={index}>
              <input
                type="radio"
                name="schedule"
                value={slot}
                checked={form.schedule === slot}
                onChange={e => setForm({ ...form, schedule: e.target.value })}
                required
              />
              {slot}
            </label>
          ))}
        </div>

        <textarea
          name="message"
          placeholder="Message (optional)"
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
        />
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default ContactForm;
