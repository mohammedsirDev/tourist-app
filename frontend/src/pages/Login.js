import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await login(form);
      loginUser(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data || 'Identifiants incorrects');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">🔑 Connexion</h2>
      {error && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nom d'utilisateur</label>
          <input required value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Mot de passe</label>
          <input type="password" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        </div>
        <button className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
      <p style={{ marginTop: 16, textAlign: 'center', color: '#888' }}>
        Pas encore de compte ? <Link to="/register" style={{ color: '#c0392b' }}>S'inscrire</Link>
      </p>
    </div>
  );
}
