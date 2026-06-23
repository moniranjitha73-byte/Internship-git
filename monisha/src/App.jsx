import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container">
      <h1>Workshop Registration</h1>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Register</button>
        </form>
      ) : (
        <div className="confirmation">
          <h2>Registration Successful!</h2>
          <p>Thank you, {name}.</p>
          <p>Your workshop registration has been confirmed.</p>
          <p>Email: {email}</p>
        </div>
      )}
    </div>
  );
}

export default App;