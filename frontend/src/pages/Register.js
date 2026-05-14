import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import { useAuth } from '../context/AuthContext';

const INTERESTS = [
  { key: 'BEACH', label: '🏖️ Plage' }, { key: 'MOUNTAIN', label: '⛰️ Montagne' },
  { key: 'HISTORY', label: '🏛️ Histoire' }, { key: 'NATURE', label: '🌿 Nature' },
  { key: 'CITY', label: '🏙️ Ville' }, { key: 'GASTRONOMY', label: '🍽️ Gastronomie' },
  { key: 'SPORTS', label: '🏄 Sports' }, { key: 'WELLNESS', label: '🧖 Bien-être' },
];

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', firstName: '', lastName: '' });
  const [interests, setInterests] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const toggleInterest = (key) => {
    setInterests(prev => prev.includes(key) ? prev.filter(i => i !== key) : [...prev, key]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await register({ ...form, interests });
      loginUser(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container" style={{ maxWidth: 560 }}>
      <h2 className="form-title">✨ Créer un compte</h2>
      {error && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="form-group">
            <label>Prénom</label>
            <input value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Nom</label>
            <input value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
          </div>
        </div>
        <div className="form-group">
          <label>Nom d'utilisateur *</label>
          <input required value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Email *</label>
          <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Mot de passe *</label>
          <input type="password" required minLength={6} value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Centres d'intérêt</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
            {INTERESTS.map(i => (
              <button type="button" key={i.key} onClick={() => toggleInterest(i.key)}
                className="btn btn-sm"
                style={{ background: interests.includes(i.key) ? '#c0392b' : '#eee', color: interests.includes(i.key) ? 'white' : '#333' }}>
                {i.label}
              </button>
            ))}
          </div>
        </div>
        <button className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
          {loading ? 'Inscription...' : "S'inscrire"}
        </button>
      </form>
      <p style={{ marginTop: 16, textAlign: 'center', color: '#888' }}>
        Déjà un compte ? <Link to="/login" style={{ color: '#c0392b' }}>Se connecter</Link>
      </p>
    </div>
  );
}
