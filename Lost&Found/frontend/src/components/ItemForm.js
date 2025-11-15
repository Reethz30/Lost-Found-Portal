import React, { useState } from 'react';
import axios from 'axios';
import './ItemForm.css';

const ItemForm = ({ onItemAdded, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    contact: '',
    type: 'lost'
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Photo size must be less than 5MB');
        return;
      }
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('contact', formData.contact);
      data.append('type', formData.type);
      if (photo) {
        data.append('photo', photo);
      }

      const response = await axios.post('/api/items', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        // Reset form
        setFormData({
          title: '',
          description: '',
          contact: '',
          type: 'lost'
        });
        setPhoto(null);
        setPhotoPreview(null);
        onItemAdded();
      }
    } catch (err) {
      console.error('Error creating item:', err);
      if (err.response && err.response.data) {
        if (err.response.data.errors && Array.isArray(err.response.data.errors)) {
          // Handle validation errors
          const errorMessages = err.response.data.errors.map(e => 
            e.message || e.msg || `${e.field}: ${e.message || e.msg}`
          ).join(', ');
          setError(errorMessages);
        } else if (err.response.data.message) {
          setError(err.response.data.message);
        } else if (err.response.data.error) {
          setError(err.response.data.error);
        } else {
          setError('Error creating item. Please try again.');
        }
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('Error creating item. Please check your connection and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="item-form-container">
      <h2>Add Lost/Found Item</h2>
      <form onSubmit={handleSubmit} className="item-form">
        <div className="form-group">
          <label htmlFor="type">Type *</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          >
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Lost iPhone 12"
            required
            minLength="3"
            maxLength="100"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide detailed description of the item..."
            required
            minLength="10"
            maxLength="500"
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact">Contact Information *</label>
          <input
            type="text"
            id="contact"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Email or phone number"
            required
            minLength="5"
            maxLength="100"
          />
        </div>

        <div className="form-group">
          <label htmlFor="photo">Photo (Optional)</label>
          <input
            type="file"
            id="photo"
            name="photo"
            accept="image/*"
            onChange={handlePhotoChange}
          />
          {photoPreview && (
            <div className="photo-preview">
              <img src={photoPreview} alt="Preview" />
              <button
                type="button"
                onClick={() => {
                  setPhoto(null);
                  setPhotoPreview(null);
                }}
                className="btn-remove-photo"
              >
                Remove Photo
              </button>
            </div>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Item'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ItemForm;

