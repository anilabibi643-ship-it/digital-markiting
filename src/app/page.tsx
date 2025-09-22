"use client";
import React from "react";
import "./globals.css";

export default function HomePage() {
  const products = [
    { id: 1, name: "Product 1", price: "Rs. 2500" },
    { id: 2, name: "Product 2", price: "Rs. 1800" },
    { id: 3, name: "Product 3", price: "Rs. 1200" },
  ];

  const socialIcons = [
    { name: "F", url: "#", color: "#3b5998" },
    { name: "T", url: "#", color: "#00acee" },
    { name: "I", url: "#", color: "#C13584" },
    { name: "L", url: "#", color: "#0A66C2" },
  ];

  return (
    <main>
      {/* Header */}
      <header>
        <h1>🌐 My Digital Brand</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* Floating Icons */}
      <div className="floating-icons">
        {socialIcons.map((icon, i) => (
          <a key={i} href={icon.url} style={{ backgroundColor: icon.color }}>
            {icon.name}
          </a>
        ))}
      </div>

      {/* Hero Section */}
      <section className="hero">
        <h2 className="hero-heading">Welcome to My Brand</h2>
        <p className="hero-text">Grow your business with Digital Marketing 🚀</p>

        {/* Banner */}
        <div className="ad-banner">
          <h3>🔥 Limited Offer: Get 30% OFF on Services! 🔥</h3>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <h2>Our Features</h2>
        <div className="cards">
          <div className="card">
            <div className="icon">📈</div>
            <h3>SEO Optimization</h3>
            <p>Rank your website on Google top results.</p>
          </div>
          <div className="card">
            <div className="icon">📱</div>
            <h3>Social Media Ads</h3>
            <p>Promote your brand on all major platforms.</p>
          </div>
          <div className="card">
            <div className="icon">💻</div>
            <h3>Web Development</h3>
            <p>Create beautiful, responsive websites.</p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section">
        <h2>Our Products</h2>
        <div className="cards">
          {products.map((p) => (
            <div key={p.id} className="card">
              <div className="image-placeholder">{p.name} Img</div>
              <h3>{p.name}</h3>
              <p>{p.price}</p>
              <button>Buy Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="section blog">
        <h2>Latest Blog</h2>
        <div className="cards">
          <div className="card">
            <div className="image-placeholder">Blog Img</div>
            <h3>How Digital Marketing Helps Your Business</h3>
            <p>Discover the latest strategies in the digital world.</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section subscribe">
        <h2>Subscribe to Newsletter</h2>
        <form onSubmit={(e) => e.preventDefault()} className="email-form">
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; 2025 My Digital Brand. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
