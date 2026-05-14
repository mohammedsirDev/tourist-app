import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSites } from '../services/api';

const TYPE_EMOJIS = {
  BEACH: '🏖️', MOUNTAIN: '⛰️', HISTORY: '🏛️',
  NATURE: '🌿', CITY: '🏙️', GASTRONOMY: '🍽️',
  SPORTS: '🏄', WELLNESS: '🧖'
};

const TYPE_LABELS = {
  BEACH: 'Plage', MOUNTAIN: 'Montagne', HISTORY: 'Histoire & Culture',
  NATURE: 'Nature', CITY: 'Ville', GASTRONOMY: 'Gastronomie',
  SPORTS: 'Sports', WELLNESS: 'Bien-être'
};

export default function Home() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', siteType: '', city: '' });

  const loadSites = (params) => {
    setLoading(true);
    getSites(params)
      .then(res => setSites(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadSites({}); }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    loadSites(filters);
  };

  const handleReset = () => {
    setFilters({ name: '', siteType: '', city: '' });
    loadSites({});
  };

  return (
    <div>
      <div className="page-header">
        <h1>Découvrez le Maroc 🌍</h1>
        <p>Explorez les plus beaux sites touristiques du Royaume</p>
      </div>

      <form className="filters" onSubmit={handleFilter}>
        <input
          placeholder="Rechercher par nom..."
          value={filters.name}
          onChange={e => setFilters({ ...filters, name: e.target.value })}
        />
        <select value={filters.siteType} onChange={e => setFilters({ ...filters, siteType: e.target.value })}>
          <option value="">Tous les types</option>
          {Object.entries(TYPE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{TYPE_EMOJIS[k]} {v}</option>
          ))}
        </select>
        <input
          placeholder="Ville..."
          value={filters.city}
          onChange={e => setFilters({ ...filters, city: e.target.value })}
        />
        <button type="submit" className="btn btn-primary">Rechercher</button>
        <button type="button" className="btn btn-secondary" onClick={handleReset}>Réinitialiser</button>
      </form>

      {loading ? (
        <div className="loading">⏳ Chargement des sites...</div>
      ) : sites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <p>Aucun site trouvé</p>
        </div>
      ) : (
        <div className="site-grid">
          {sites.map(site => (
            <Link to={`/sites/${site.id}`} key={site.id} className="site-card">
              {site.imagePath ? (
                <img src={`/uploads/${site.imagePath}`} alt={site.name} className="site-card-img" />
              ) : (
                <div className="site-card-img-placeholder">
                  {TYPE_EMOJIS[site.siteType] || '🏔️'}
                </div>
              )}
              <div className="site-card-body">
                <div className="site-card-title">{site.name}</div>
                <div className="site-card-city">📍 {site.city}</div>
                <span className={`badge badge-${site.siteType.toLowerCase()}`}>
                  {TYPE_EMOJIS[site.siteType]} {TYPE_LABELS[site.siteType]}
                </span>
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
