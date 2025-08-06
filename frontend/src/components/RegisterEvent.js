import { useEffect, useState } from "react";
import axios from "axios";

const RegisterEvent = () => {
  const [events, setEvents] = useState([]);
  const [email, setEmail] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/events")
      .then(res => setEvents(res.data));
  }, []);

  const register = async (id) => {
    if (!email) return alert("Please enter your email first.");
    await axios.post(`http://localhost:5000/api/events/${id}/register`, { userEmail: email });
    alert("Registered!");
  };

  return (
    <div className="container">
      <h2>Register for Events (Student)</h2>
      <input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      {events.map(event => (
        <div className="event" key={event._id}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
          <button onClick={() => register(event._id)}>Register</button>
        </div>
      ))}
    </div>
  );
};

export default RegisterEvent;
