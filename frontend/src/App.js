import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EventList from "./components/EventList";
import CreateEvent from "./components/CreateEvent";
import RegisterEvent from "./components/RegisterEvent";
import Dashboard from "./components/Dashboard";

const App = () => {
  return (
    <Router>
      <div className="container">
        <h1>🎓 College Event Management System</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/create">Create Event</Link> | <Link to="/register">Register</Link> | <Link to="/dashboard">Dashboard</Link>
        </nav>
        <Routes>
          <Route path="/" element={<EventList />} />
          <Route path="/create" element={<CreateEvent />} />
          <Route path="/register" element={<RegisterEvent />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
