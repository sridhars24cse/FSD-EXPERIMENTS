import React, { useState, useRef } from "react";
import '../styling/Mainform.css'; // using existing css folder but keeping it simple

function Form({ onAddStudent }) {
  // Controlled component states
  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cAge, setCAge] = useState("");
  const [cCourse, setCCourse] = useState("");

  // Uncontrolled component refs
  const uName = useRef();
  const uEmail = useRef();
  const uAge = useRef();
  const uCourse = useRef();

  // Handler for controlled form
  const handleControlledSubmit = (e) => {
    e.preventDefault();
    onAddStudent({
      name: cName,
      email: cEmail,
      age: cAge,
      course: cCourse,
      formType: "Controlled (useState)"
    });
    // clear form fields after submit
    setCName("");
    setCEmail("");
    setCAge("");
    setCCourse("");
  };

  // Handler for uncontrolled form
  const handleUncontrolledSubmit = (e) => {
    e.preventDefault();
    onAddStudent({
      name: uName.current.value,
      email: uEmail.current.value,
      age: uAge.current.value,
      course: uCourse.current.value,
      formType: "Uncontrolled (useRef)"
    });
    // clear form using native form reset
    e.target.reset();
  };

  return (
    <div className="forms-container">
      <div className="form-section">
        <h2>1. Controlled Form (Using useState)</h2>
        <form onSubmit={handleControlledSubmit} className="student-form">
          <div>
            <label>Name: </label>
            <input type="text" value={cName} onChange={(e) => setCName(e.target.value)} required />
          </div>
          <div>
            <label>Email: </label>
            <input type="email" value={cEmail} onChange={(e) => setCEmail(e.target.value)} required />
          </div>
          <div>
            <label>Age: </label>
            <input type="number" value={cAge} onChange={(e) => setCAge(e.target.value)} required />
          </div>
          <div>
            <label>Course: </label>
            <input type="text" value={cCourse} onChange={(e) => setCCourse(e.target.value)} required />
          </div>
          <button type="submit">Register (Controlled)</button>
        </form>
      </div>

      <div className="form-section">
        <h2>2. Uncontrolled Form (Using useRef)</h2>
        <form onSubmit={handleUncontrolledSubmit} className="student-form">
          <div>
            <label>Name: </label>
            <input type="text" ref={uName} required />
          </div>
          <div>
            <label>Email: </label>
            <input type="email" ref={uEmail} required />
          </div>
          <div>
            <label>Age: </label>
            <input type="number" ref={uAge} required />
          </div>
          <div>
            <label>Course: </label>
            <input type="text" ref={uCourse} required />
          </div>
          <button type="submit">Register (Uncontrolled)</button>
        </form>
      </div>
    </div>
  );
}

export default Form;
