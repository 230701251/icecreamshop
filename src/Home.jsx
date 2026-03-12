import React from "react";
import "./App.css";

function App() {
  const items = [
    { name: "Vanilla", price: 80 },
    { name: "Chocolate", price: 100 },
    { name: "Strawberry", price: 90 },
    { name: "Mango", price: 85 },
    { name: "Butterscotch", price: 95 },
    { name: "Black Currant", price: 110 },
    { name: "Pista", price: 105 },
    { name: "Blueberry", price: 150 },
    { name: "Chikko", price: 60 },
    { name: "Casada", price: 100 },
    { name: "Spiral", price: 50 },
    { name: "Tender Coconut", price: 120 }
  ];

  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <h2>🍨 Sweet Scoops</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>
          <a href="/login" className="login-btn">Login</a>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="hero">
        <h1>Experience Happiness in Every Scoop 🍦</h1>
        <p>Fresh • Creamy • Handcrafted with Love</p>
        <button className="primary-btn">Order Now</button>
      </section>

      {/* Menu */}
      <section id="menu" className="menu">
        <h2>Our Special Flavours</h2>
        <div className="card-container">
          {items.map((item, i) => (
            <div key={i} className="card">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button>Buy Now</button>
            </div>
          ))}
        </div>
      </section>

            {/* Offers */}


      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Get in Touch</h2>
        <div className="contact-box">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Your Address" />
          <input type="tel" placeholder="Phone Number" />
          <button>Submit</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2026 Sweet Scoops | Made with ❤️
      </footer>

    </div>
  );
}

export default App;