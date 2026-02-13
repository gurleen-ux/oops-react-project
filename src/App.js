import React from "react";
import Student from "./classes/Student";
import Teacher from "./classes/Teacher";
import Person from "./classes/Person";
import "./App.css";

function App() {

  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics")
  ];

  return (
    <div className="container">
      <h1>Person Class Hierarchy</h1>

      <div className="card-grid">
        {people.map((p, index) => (
          <div key={index} className="card">

            <span className={`badge ${p.getRole().toLowerCase()}`}>
              {p.getRole()}
            </span>

            <h2>{p.name}</h2>
            <p><strong>Age:</strong> {p.age}</p>
            <p className="desc">{p.getDetails()}</p>

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
