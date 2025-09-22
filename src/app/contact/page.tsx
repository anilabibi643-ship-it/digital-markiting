"use client";
import React from "react";
import "../globals.css";

export default function ContactPage() {
  return (
    <main>
      <header>
        <h1>Contact Us</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <section className="section">
        <h2>Get in Touch</h2>
        <p>
          Have questions or want to place an order? Fill out the form below or reach out to us.
        </p>

        <form onSubmit={(e) => e.preventDefault()} className="email-form" style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"15px", marginTop:"30px" }}>
          <input type="text" placeholder="Your Name" required style={{ width:"300px" }} />
          <input type="email" placeholder="Your Email" required style={{ width:"300px" }} />
          <textarea placeholder="Your Message" rows={5} required style={{ width:"300px" }}></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      <section className="section">
        <h2>Contact Details</h2>
        <p>Email: contact@mybrand.com</p>
        <p>Phone: +92 300 0000000</p>
        <p>Address: City, Country</p>
      </section>

      <footer>
        <p>&copy; 2025 My Brand. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
