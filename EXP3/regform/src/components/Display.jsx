import React from "react";
import '../styling/Displayform.css'; // using existing css file location

function Display({ students }) {
  if (students.length === 0) {
    return <div><p>No students registered yet.</p></div>;
  }

  return (
    <div>
      <h2>Registered Students List</h2>
      <table border="1" cellPadding="5" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Display;
