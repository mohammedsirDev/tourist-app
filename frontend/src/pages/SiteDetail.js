import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getSite, getSiteReviews, createReview, deleteReview, toggleInteraction, recordView, getFavorites, getVisited } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function SiteDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [site, setSite] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isVisited, setIsVisited] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '', visitDate: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getSite(id).then(res => setSite(res.data));
    getSiteReviews(id).then(res => setReviews(res.data));
    if (user) {
      recordView(id).catch(() => {});
      getFavorites().then(res => setIsFavorite(res.data.includes(Number(id))));
      getVisited().then(res => setIsVisited(res.data.includes(Number(id))));
    }
  }, [id, user]);

  const handleToggle = async (type) => {
    const res = await toggleInteraction(id, type);
    if (type === 'FAVORITE') setIsFavorite(res.data.active);
    if (type === 'VISITED') setIsVisited(res.data.active);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await createReview({ ...reviewForm, siteId: Number(id) });
      setReviews([res.data, ...reviews]);
      setShowReviewForm(false);
      setReviewForm({ rating: 5, title: '', comment: '', visitDate: '' });
      getSite(id).then(r => setSite(r.data)); // refresh rating
    } catch (err) {
      setError(err.response?.data || 'Erreur lors de la soumission');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    await deleteReview(reviewId);
    setReviews(reviews.filter(r => r.id !== reviewId));
  };

  if (!site) return <div className="loading">⏳ Chargement...</div>;

  return (
    <div>
      {site.imagePath ? (
        <img src={`/uploads/${site.imagePath}`} alt={site.name} className="site-detail-img" />
      ) : (
        <div style={{ width: '100%', height: 300, background: 'linear-gradient(135deg,#c0392b22,#922b2122)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', marginBottom: 24 }}>🏔️</div>
      )}

      <div className="site-detail-header">
        <div>
          <h1 style={{ fontSize: '2rem', color: '#922b21' }}>{site.name}</h1>
          <p style={{ color: '#888', marginTop: 4 }}>📍 {site.city}, {site.country}</p>
          {site.averageRating && (
            <p style={{ marginTop: 6 }}>
              {'⭐'.repeat(Math.round(site.averageRating))} <strong>{site.averageRating}/5</strong>
              <span style={{ color: '#aaa', marginLeft: 6 }}>({site.reviewsCount} avis)</span>
            </p>
          )}
        </div>
        {user && (
          <div className="site-detail-actions">
            <button className={`btn ${isFavorite ? 'btn-danger' : 'btn-secondary'}`} onClick={() => handleToggle('FAVORITE')}>
              {isFavorite ? '❤️ Favori' : '🤍 Ajouter aux favoris'}
            </button>
            <button className={`btn ${isVisited ? 'btn-primary' : 'btn-secondary'}`} onClick={() => handleToggle('VISITED')}>
              {isVisited ? '✅ Visité' : '📌 Marquer comme visité'}
            </button>
          </div>
        )}
      </div>

      <p style={{ lineHeight: 1.7, marginBottom: 24 }}>{site.description}</p>

      <div className="info-grid">
        <div className="info-item">
          <div className="info-item-label">Type</div>
          <div className="info-item-value">{site.siteType}</div>
        </div>
        <div className="info-item">
          <div className="info-item-label">Entrée</div>
          <div className="info-item-value">{site.entryPriceDisplay}</div>
        </div>
        {site.openingHours && (
          <div className="info-item">
            <div className="info-item-label">Horaires</div>
            <div className="info-item-value">{site.openingHours}</div>
          </div>
        )}
        {site.contactInfo && (
          <div className="info-item">
            <div className="info-item-label">Contact</div>
            <div className="info-item-value">{site.contactInfo}</div>
          </div>
        )}
        {site.website && (
          <div className="info-item">
            <div className="info-item-label">Site web</div>
            <div className="info-item-value"><a href={site.website} target="_blank" rel="noreferrer">{site.website}</a></div>
          </div>
        )}
      </div>

      {site.activitiesList?.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 10 }}>Activités disponibles</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {site.activitiesList.map(a => (
              <span key={a} className="badge" style={{ background: '#f5f0eb', color: '#555' }}>🎯 {a}</span>
            ))}
          </div>
        </div>
      )}

      <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid #eee' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Avis ({reviews.length})</h2>
        {user && !showReviewForm && (
          <button className="btn btn-primary" onClick={() => setShowReviewForm(true)}>✍️ Laisser un avis</button>
        )}
      </div>

      {showReviewForm && (
        <form onSubmit={handleReviewSubmit} style={{ background: 'white', padding: 20, borderRadius: 12, marginBottom: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: 16 }}>Votre avis</h3>
          {error && <p className="form-error" style={{ marginBottom: 12 }}>{error}</p>}
          <div className="form-group">
            <label>Note</label>
            <div>{[1,2,3,4,5].map(s => (
              <button type="button" key={s} className="star-btn" onClick={() => setReviewForm({...reviewForm, rating: s})}>
                {s <= reviewForm.rating ? '⭐' : '☆'}
              </button>
            ))}</div>
          </div>
          <div className="form-group">
            <label>Titre</label>
            <input required value={reviewForm.title} onChange={e => setReviewForm({...reviewForm, title: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Commentaire</label>
            <textarea required rows={4} value={reviewForm.comment} onChange={e => setReviewForm({...reviewForm, comment: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Date de visite</label>
            <input type="date" value={reviewForm.visitDate} onChange={e => setReviewForm({...reviewForm, visitDate: e.target.value})} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="btn btn-primary">Publier</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowReviewForm(false)}>Annuler</button>
          </div>
        </form>
      )}

      {reviews.length === 0 ? (
        <div className="empty-state"><div className="empty-state-icon">💬</div><p>Aucun avis pour ce site</p></div>
      ) : (
        reviews.map(review => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <div>
                <span className="review-author">👤 {review.username}</span>
                <span className="stars" style={{ marginLeft: 10 }}>{'⭐'.repeat(review.rating)}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span className="review-date">{new Date(review.createdAt).toLocaleDateString('fr-FR')}</span>
                {user && (user.id === review.userId || user.role === 'ADMIN') && (
                  <button className="btn btn-danger btn-sm" onClick={() => handleDeleteReview(review.id)}>🗑️</button>
                )}
              </div>
            </div>
            <strong>{review.title}</strong>
            <p style={{ marginTop: 6, color: '#555' }}>{review.comment}</p>
            {review.visitDate && <p style={{ marginTop: 4, color: '#aaa', fontSize: '0.85rem' }}>Visité le {new Date(review.visitDate).toLocaleDateString('fr-FR')}</p>}
          </div>
        ))
      )}
    </div>
  );
}
