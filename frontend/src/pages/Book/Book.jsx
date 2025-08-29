import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Book() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "" });
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("Booking successful!"); // simulate API
    setForm({ name: "", phone: "", date: "", time: "" });
  };

  return (
    <div className="container" style={{ padding: 24 }}>
      <h2>Book your stay</h2>
      {success && <div className="success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="time" name="time" value={form.time} onChange={handleChange} required />
        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}
