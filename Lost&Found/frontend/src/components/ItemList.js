import React from 'react';
import axios from 'axios';
import './ItemList.css';

const ItemList = ({ items, onItemResolved }) => {
  const handleResolve = async (id) => {
    try {
      const response = await axios.patch(`/api/items/${id}/resolve`);
      if (response.data.success) {
        onItemResolved();
      }
    } catch (error) {
      console.error('Error resolving item:', error);
      alert('Error marking item as resolved. Please try again.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>No items found. Be the first to add a lost or found item!</p>
      </div>
    );
  }

  return (
    <div className="items-container">
      <h2>All Items ({items.length})</h2>
      <div className="items-grid">
        {items.map(item => (
          <div 
            key={item._id} 
            className={`item-card ${item.resolved ? 'resolved' : ''}`}
          >
            <div className="item-header">
              <span className={`item-type ${item.type}`}>
                {item.type === 'lost' ? '🔴 Lost' : '🟢 Found'}
              </span>
              {item.resolved && (
                <span className="resolved-badge">✓ Resolved</span>
              )}
            </div>

            <h3 className="item-title">{item.title}</h3>
            
            <p className="item-description">{item.description}</p>

            {item.photo && (
              <div className="item-photo">
                <img 
                  src={item.photo.startsWith('http') ? item.photo : `http://localhost:5000${item.photo}`} 
                  alt={item.title}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}

            <div className="item-contact">
              <strong>Contact:</strong> {item.contact}
            </div>

            <div className="item-footer">
              <span className="item-date">
                {new Date(item.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
              {!item.resolved && (
                <button
                  onClick={() => handleResolve(item._id)}
                  className="btn btn-resolve"
                >
                  Mark as Resolved
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemList;

