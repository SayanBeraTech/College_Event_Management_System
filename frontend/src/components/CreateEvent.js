import { useState } from "react";
import axios from "axios";

const CreateEvent = () => {
  const [form, setForm] = useState({ title: "", description: "", date: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/events", form);
    alert("Event created!");
    setForm({ title: "", description: "", date: "" });
  };

  return (
    <div className="container">
      <h2>Create Event (Admin)</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" required />
        <input type="datetime-local" name="date" value={form.date} onChange={handleChange} required />
        <button type="submit">Create Event</button>
      </form>
    </div>
  );
};

export default CreateEvent;
