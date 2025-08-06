import {useState} from "react";
import axios from "axios";

const Dashboard = () => {
  const [email, setEmail] = useState("");
  const [registered, setRegistered] = useState([]);

  const fetchRegistered = async () => {
    const res = await axios.get("http://localhost:5000/api/events");
    const filtered = res.data.filter(event => event.registeredUsers.includes(email));
    setRegistered(filtered);
  };

  return (
    <div className="container">
      <h2>Your Registered Events</h2>
      <input type="email" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button onClick={fetchRegistered}>View</button>

      {registered.map(event => (
        <div className="event" key={event._id}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
