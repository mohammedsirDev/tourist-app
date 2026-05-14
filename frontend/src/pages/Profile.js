import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateMe, getMyReviews } from '../services/api';

const INTERESTS = [
  { key: 'BEACH', label: '🏖️ Plage' }, { key: 'MOUNTAIN', label: '⛰️ Montagne' },
  { key: 'HISTORY', label: '🏛️ Histoire' }, { key: 'NATURE', label: '🌿 Nature' },
  { key: 'CITY', label: '🏙️ Ville' }, { key: 'GASTRONOMY', label: '🍽️ Gastronomie' },
  { key: 'SPORTS', label: '🏄 Sports' }, { key: 'WELLNESS', label: '🧖 Bien-être' },
];

export default function Profile() {
  const { user, loginUser } = useAuth();
  const [form, setForm] = useState({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    bio: user.bio || '',
    interests: user.interests || [],
  });
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [myReviews, setMyReviews] = useState([]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'reviews' && myReviews.length === 0) {
      getMyReviews().then(res => setMyReviews(res.data));
    }
  };

  const toggleInterest = (key) => {
    setForm(prev => ({
      ...prev,
      interests: prev.interests.includes(key)
        ? prev.interests.filter(i => i !== key)
        : [...prev.interests, key]
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const res = await updateMe(form);
    const token = localStorage.getItem('token');
    loginUser(token, res.data);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabStyle = (tab) => ({
    padding: '10px 20px', cursor: 'pointer', border: 'none', background: 'none',
    fontWeight: activeTab === tab ? 700 : 400,
    borderBottom: activeTab === tab ? '3px solid #c0392b' : '3px solid transparent',
    color: activeTab === tab ? '#c0392b' : '#666',
  });

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <div className="page-header">
        <h1>👤 {user.username}</h1>
        <p style={{ color: '#888' }}>{user.email} · {user.role}</p>
      </div>

      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #eee', marginBottom: 24 }}>
        <button style={tabStyle('profile')} onClick={() => handleTabChange('profile')}>Mon profil</button>
        <button style={tabStyle('reviews')} onClick={() => handleTabChange('reviews')}>Mes avis</button>
      </div>

      {activeTab === 'profile' && (
        <form onSubmit={handleSave} style={{ background: 'white', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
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
            <label>Bio</label>
            <textarea rows={3} value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} placeholder="Parlez-nous de vous..." />
          </div>
          <div className="form-group">
            <label>Centres d'intérêt</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
              {INTERESTS.map(i => (
                <button type="button" key={i.key} onClick={() => toggleInterest(i.key)}
                  className="btn btn-sm"
                  style={{ background: form.interests.includes(i.key) ? '#c0392b' : '#eee', color: form.interests.includes(i.key) ? 'white' : '#333' }}>
                  {i.label}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            {saved ? '✅ Sauvegardé !' : '💾 Sauvegarder'}
          </button>
        </form>
      )}

      {activeTab === 'reviews' && (
        <div>
          {myReviews.length === 0 ? (
            <div className="empty-state"><div className="empty-state-icon">💬</div><p>Aucun avis pour le moment</p></div>
          ) : (
            myReviews.map(r => (
              <div key={r.id} className="review-card">
                <div className="review-header">
                  <div>
                    <strong>{r.siteName}</strong>
                    <span className="stars" style={{ marginLeft: 10 }}>{'⭐'.repeat(r.rating)}</span>
                  </div>
                  <span className="review-date">{new Date(r.createdAt).toLocaleDateString('fr-FR')}</span>
                </div>
                <p><strong>{r.title}</strong></p>
                <p style={{ color: '#555', marginTop: 4 }}>{r.comment}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
