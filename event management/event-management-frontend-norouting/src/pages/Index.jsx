import React, {useEffect} from 'react';

const Index = () => {
  useEffect(() => {
    // Page-specific initialization can go here.
    // If original page had inline scripts that depended on DOM ready, consider moving them here.
  }, []);

  return (
    <div className="index-page" dangerouslySetInnerHTML={ { __html: `<div class="landing-page">
        <nav class="navbar">
            <div class="nav-container">
                <div class="logo">
                    <i class="fas fa-calendar-star"></i>
                    <span>EventMaster</span>
                </div>
                <div class="nav-buttons">
                    <button class="btn-secondary" onclick="location.href='login.html'">
                        <i class="fas fa-sign-in-alt"></i> Login
                    </button>
                    <button class="btn-primary" onclick="location.href='signup.html'">
                        <i class="fas fa-user-plus"></i> Sign Up
                    </button>
                </div>
            </div>
        </nav>

        <section class="hero">
            <div class="hero-content">
                <h1 class="hero-title">Create Unforgettable Moments</h1>
                <p class="hero-subtitle">Plan your perfect event with our comprehensive event management platform</p>
                <button class="btn-hero" onclick="location.href='login.html'">
                    Get Started <i class="fas fa-arrow-right"></i>
                </button>
            </div>
            <div class="hero-overlay"></div>
        </section>

        <section class="features">
            <div class="container">
                <h2 class="section-title">Why Choose EventMaster?</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-birthday-cake"></i>
                        </div>
                        <h3>Birthday Parties</h3>
                        <p>Celebrate special moments with customized birthday events</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-ring"></i>
                        </div>
                        <h3>Weddings</h3>
                        <p>Make your dream wedding come true with our expert planning</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-briefcase"></i>
                        </div>
                        <h3>Corporate Events</h3>
                        <p>Professional events that leave lasting impressions</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-palette"></i>
                        </div>
                        <h3>Custom Themes</h3>
                        <p>Personalize every detail to match your vision</p>
                    </div>
                </div>
            </div>
        </section>

        <footer class="footer">
            <p>&copy; 2024 EventMaster. All rights reserved.</p>
        </footer>
    </div>` } } />
  );
};

export default Index;
