import React from "react";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <form>
        <input type="text" placeholder="Enter Name" />

        <input type="email" placeholder="Enter Email" />

        <textarea rows="5" placeholder="Your Message"></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;