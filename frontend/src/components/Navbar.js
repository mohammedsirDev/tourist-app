import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🇲🇦 Sites Touristiques</Link>
      <div className="navbar-links">
        <Link to="/">Accueil</Link>
        {user ? (
          <>
            <Link to="/favorites">❤️ Favoris</Link>
            <Link to="/profile">👤 {user.username}</Link>
            <button onClick={handleLogout}>Déconnexion</button>
          </>
        ) : (
          <>
            <Link to="/login">Connexion</Link>
            <Link to="/register">S'inscrire</Link>
          </>
        )}
      </div>
    </nav>
  );
}
