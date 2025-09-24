import React from "react";
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import FAQ from "./components/FAQ";
import ContactForm from "./components/ContactForm";
import ContactDetails from "./components/ContactDetails";

function App() {
  return (
    <div>
      <Hero />
      <Courses />
      <FAQ />
      <ContactForm />
      <ContactDetails />
    </div>
  );
}

export default App;
