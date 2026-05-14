import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFavorites, getVisited, getSites } from '../services/api';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [visited, setVisited] = useState([]);
  const [allSites, setAllSites] = useState([]);
  const [activeTab, setActiveTab] = useState('favorites');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getFavorites(), getVisited(), getSites()])
      .then(([favRes, visitRes, sitesRes]) => {
        setFavorites(favRes.data);
        setVisited(visitRes.data);
        setAllSites(sitesRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const favoriteSites = allSites.filter(s => favorites.includes(s.id));
  const visitedSites = allSites.filter(s => visited.includes(s.id));
  const currentList = activeTab === 'favorites' ? favoriteSites : visitedSites;

  const tabStyle = (tab) => ({
    padding: '10px 24px', cursor: 'pointer', border: 'none', background: 'none',
    fontWeight: activeTab === tab ? 700 : 400,
    borderBottom: activeTab === tab ? '3px solid #c0392b' : '3px solid transparent',
    color: activeTab === tab ? '#c0392b' : '#666',
  });

  if (loading) return <div className="loading">⏳ Chargement...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Mes sites sauvegardés</h1>
      </div>

      <div style={{ display: 'flex', borderBottom: '1px solid #eee', marginBottom: 24 }}>
        <button style={tabStyle('favorites')} onClick={() => setActiveTab('favorites')}>
          ❤️ Favoris ({favoriteSites.length})
        </button>
        <button style={tabStyle('visited')} onClick={() => setActiveTab('visited')}>
          ✅ Visités ({visitedSites.length})
        </button>
      </div>

      {currentList.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">{activeTab === 'favorites' ? '🤍' : '🗺️'}</div>
          <p>{activeTab === 'favorites' ? 'Aucun favori encore' : 'Aucun site visité encore'}</p>
          <Link to="/" className="btn btn-primary" style={{ display: 'inline-block', marginTop: 16 }}>
            Explorer les sites
          </Link>
        </div>
      ) : (
        <div className="site-grid">
          {currentList.map(site => (
            <Link to={`/sites/${site.id}`} key={site.id} className="site-card">
              <div className="site-card-img-placeholder">🏔️</div>
              <div className="site-card-body">
                <div className="site-card-title">{site.name}</div>
                <div className="site-card-city">📍 {site.city}</div>
                {site.averageRating && (
                  <span className="site-card-rating">⭐ {site.averageRating}</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
