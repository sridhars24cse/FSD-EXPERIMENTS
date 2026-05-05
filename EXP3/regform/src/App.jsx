import React, { useState } from 'react';
import Form from './components/Form';
import Display from './components/Display';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);

  // function to add new student to the list
  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
    console.log("Registered Student Info:", newStudent);
  };

  return (
    <>
    <hr />
    <h1>STUDENTFORM</h1>
    <div className="container">
      <div className="main-content">
        <Form onAddStudent={addStudent} />
        <br />
        <hr />
        <br />
        <Display students={students} />
      </div>
    </div>
    </>
  );
}

export default App;
