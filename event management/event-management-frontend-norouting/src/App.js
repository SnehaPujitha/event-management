import React, {useState} from 'react';
import './assets/css/styles.css';
import './assets/css/styles2.css';
import Index from './pages/Index';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Cart from './pages/Cart';
import Catering from './pages/Catering';
import Feedback from './pages/Feedback';
import Themes from './pages/Themes';

function App() {
  const [page, setPage] = useState('index');

  const renderPage = () => {
    switch(page) {
      case 'index': return <Index />;
      case 'home': return <Home />;
      case 'login': return <Login />;
      case 'signup': return <Signup />;
      case 'cart': return <Cart />;
      case 'catering': return <Catering />;
      case 'feedback': return <Feedback />;
      case 'themes': return <Themes />;
      default: return <div>Page not found</div>;
    }
  };

  return (
    <div className="app-root">
      <header className="top-nav">
        <div className="nav-container">
          <div className="logo">
            <h1>Event Management</h1>
          </div>
          <nav className="nav-links">
          <button className="nav-btn" onClick={() => setPage("index")}>Index</button>
          <button className="nav-btn" onClick={() => setPage("home")}>Home</button>
          <button className="nav-btn" onClick={() => setPage("login")}>Login</button>
          <button className="nav-btn" onClick={() => setPage("signup")}>Signup</button>
          <button className="nav-btn" onClick={() => setPage("cart")}>Cart</button>
          <button className="nav-btn" onClick={() => setPage("catering")}>Catering</button>
          <button className="nav-btn" onClick={() => setPage("feedback")}>Feedback</button>
          <button className="nav-btn" onClick={() => setPage("themes")}>Themes</button>
          </nav>
        </div>
      </header>
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
