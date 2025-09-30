import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Register from './components/Register';
import Login from './components/Login';
import MovieSearch from './components/MovieSearch';
import MovieDetail from './components/MovieDetail';
import Favorites from './components/Favorites';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  console.log('Token in App.jsx:', token);

  const handleLogin = (newToken) => {
    console.log('Setting token:', newToken);
    setToken(newToken);
    localStorage.setItem('token', newToken);
  };

  const handleLogout = () => {
    console.log('Logging out');
    setToken('');
    localStorage.removeItem('token');
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-300 text-gray-900">
        <Navbar token={token} onLogout={handleLogout} />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/" element={token ? <MovieSearch token={token} /> : <Login onLogin={handleLogin} />} />
            <Route path="/movie/:id" element={<MovieDetail token={token} />} />
            <Route path="/favorites" element={<Favorites token={token} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;