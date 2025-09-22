"use client";
import React from "react";
import "../globals.css";

export default function AboutPage() {
  return (
    <main>
      <header>
        <h1>About Us</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <section className="section">
        <h2>Who We Are</h2>
        <p>
          We are a professional clothing brand focused on delivering high-quality products
          for men, women, and kids. Our team ensures trendy designs and excellent customer service.
        </p>
        <div className="image-placeholder">Team Image Placeholder</div>
      </section>

      <section className="section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to provide stylish and affordable clothing while maintaining
          the highest standards of quality and sustainability.
        </p>
      </section>

      <footer>
        <p>&copy; 2025 My Brand. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
