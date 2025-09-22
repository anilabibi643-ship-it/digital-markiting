"use client";
import React from "react";
import "../globals.css";

export default function ServicesPage() {
  const services = [
    "Custom Tailoring",
    "Fashion Consulting",
    "Online Shopping Support",
    "Gift Packaging",
    "Worldwide Delivery"
  ];

  return (
    <main>
      <header>
        <h1>Our Services</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <section className="section">
        <h2>What We Offer</h2>
        <div className="cards">
          {services.map((service, i) => (
            <div key={i} className="card">
              <div className="image-placeholder">{service} Icon</div>
              <h3>{service}</h3>
              <p>
                Professional and high-quality {service.toLowerCase()} service to meet your fashion needs.
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>&copy; 2025 My Brand. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
