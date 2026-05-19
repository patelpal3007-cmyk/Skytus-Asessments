import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.message
    ) {
      setError("All fields are required");
    } else {
      setError("");
      alert("Message Sent Successfully");
    }
  };

  return (
    <section id="contact" className="section">
      <h2>Contact</h2>

      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Enter Message"
          onChange={handleChange}
        />

        <button type="submit">Send</button>

        {error && <p className="error">{error}</p>}
      </form>
    </section>
  );
}

export default Contact;
