import React, { useEffect, useState } from "react";

const Themes = () => {
  const [userName, setUserName] = useState("Guest");
  const [eventType, setEventType] = useState("custom");
  const [themesList, setThemesList] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  // Theme Data
  const themes = {
    birthday: [
      { id: "princess", name: "Princess Theme", price: 15000, icon: "fa-crown", description: "Magical princess decorations with pink and gold" },
      { id: "superhero", name: "Superhero Theme", price: 18000, icon: "fa-mask", description: "Action-packed superhero decorations" },
      { id: "unicorn", name: "Unicorn Theme", price: 16000, icon: "fa-horse", description: "Colorful unicorn wonderland" },
      { id: "tropical", name: "Tropical Paradise", price: 20000, icon: "fa-umbrella-beach", description: "Beach vibes with tropical decorations" },
      { id: "vintage", name: "Vintage Classic", price: 17000, icon: "fa-clock", description: "Elegant vintage style decorations" },
      { id: "custom-birthday", name: "Custom Theme", price: 0, icon: "fa-palette", description: "Design your own unique theme" },
    ],
    wedding: [
      { id: "royal", name: "Royal Wedding", price: 150000, icon: "fa-chess-king", description: "Luxurious royal palace theme" },
      { id: "garden", name: "Garden Wedding", price: 120000, icon: "fa-leaf", description: "Beautiful outdoor garden setup" },
      { id: "beach", name: "Beach Wedding", price: 130000, icon: "fa-water", description: "Romantic beach ceremony" },
      { id: "rustic", name: "Rustic Charm", price: 110000, icon: "fa-barn", description: "Countryside rustic elegance" },
      { id: "modern", name: "Modern Minimalist", price: 140000, icon: "fa-gem", description: "Contemporary and sleek design" },
      { id: "custom-wedding", name: "Custom Theme", price: 0, icon: "fa-palette", description: "Personalize every detail" },
    ],
    corporate: [
      { id: "professional", name: "Professional", price: 50000, icon: "fa-building", description: "Formal corporate setting" },
      { id: "tech", name: "Tech Conference", price: 60000, icon: "fa-laptop", description: "Modern tech-themed setup" },
      { id: "networking", name: "Networking Event", price: 45000, icon: "fa-handshake", description: "Interactive networking space" },
      { id: "gala", name: "Corporate Gala", price: 80000, icon: "fa-champagne-glasses", description: "Elegant gala evening" },
      { id: "custom-corporate", name: "Custom Theme", price: 0, icon: "fa-palette", description: "Tailored to your brand" },
    ],
    default: [
      { id: "elegant", name: "Elegant Classic", price: 25000, icon: "fa-star", description: "Timeless elegant decorations" },
      { id: "colorful", name: "Colorful Celebration", price: 22000, icon: "fa-rainbow", description: "Vibrant and cheerful theme" },
      { id: "minimalist", name: "Minimalist Modern", price: 20000, icon: "fa-circle", description: "Clean and simple design" },
      { id: "luxury", name: "Luxury Premium", price: 35000, icon: "fa-diamond", description: "High-end luxury decorations" },
      { id: "custom-default", name: "Custom Theme", price: 0, icon: "fa-palette", description: "Create your own theme" },
    ],
  };

  useEffect(() => {
    // Authentication check
    if (!localStorage.getItem("isLoggedIn")) {
      window.location.href = "index.html";
      return;
    }

    const storedName = localStorage.getItem("userName") || "Guest";
    setUserName(storedName);

    const cart = JSON.parse(localStorage.getItem("eventCart")) || {};
    const selectedType = cart.eventType || "default";
    setEventType(selectedType);

    const eventThemes = themes[selectedType] || themes.default;
    setThemesList(eventThemes);

    updateCartBadge();
  }, []);

  const updateCartBadge = () => {
    const cart = JSON.parse(localStorage.getItem("eventCart")) || {};
    let count = 0;
    if (cart.theme) count++;
    if (cart.catering?.items) count += cart.catering.items.length;
    setCartCount(count);
  };

  const selectTheme = (themeId, themeName, themePrice) => {
    const cart = JSON.parse(localStorage.getItem("eventCart")) || {};
    cart.theme = { id: themeId, name: themeName, price: themePrice };
    localStorage.setItem("eventCart", JSON.stringify(cart));
    window.location.href = "catering.html";
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("eventCart");
    window.location.href = "index.html";
  };

  return (
    <div className="themes-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <i className="fas fa-calendar-star"></i>
            <span>EventMaster</span>
          </div>
          <div className="nav-menu">
            <a href="home.html" className="nav-link">
              Home
            </a>
            <a href="cart.html" className="nav-link">
              <i className="fas fa-shopping-cart"></i> Cart
              <span className="cart-badge">{cartCount}</span>
            </a>
          </div>
          <div className="nav-buttons">
            <span className="user-greeting">Welcome, {userName}!</span>
            <button className="btn-secondary" onClick={logout}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="main-content">
        <section className="page-header">
          <div className="container">
            <button className="btn-back" onClick={() => window.history.back()}>
              <i className="fas fa-arrow-left"></i> Back
            </button>
            <h1 className="page-title">Select Your Event Theme</h1>
            <p className="page-subtitle">
              Choose the perfect theme for your {eventType.replace("-", " ")} event
            </p>
          </div>
        </section>

        {/* Themes */}
        <section className="themes-section">
          <div className="container">
            <div className="themes-grid">
              {themesList.map((theme) => (
                <div
                  key={theme.id}
                  className={`theme-card ${theme.price === 0 ? "custom-theme" : ""}`}
                  onClick={() => selectTheme(theme.id, theme.name, theme.price)}
                >
                  <div className="theme-icon">
                    <i className={`fas ${theme.icon}`}></i>
                  </div>
                  <h3>{theme.name}</h3>
                  <p>{theme.description}</p>
                  <div className="theme-price">
                    {theme.price > 0 ? `₹${theme.price.toLocaleString()}` : "Custom Pricing"}
                  </div>
                  <button className="btn-card">Select Theme</button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 EventMaster. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Themes;
