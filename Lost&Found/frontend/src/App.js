import React, { useState, useEffect } from 'react';
import './App.css';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/items');
      const data = await response.json();
      if (data.success) {
        setItems(data.data);
      }
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleItemAdded = () => {
    fetchItems();
    setShowForm(false);
  };

  const handleItemResolved = () => {
    fetchItems();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🔍 Lost & Found Portal</h1>
        <p>Report and find lost items in your community</p>
      </header>

      <main className="App-main">
        <div className="container">
          <button 
            className="btn btn-primary add-item-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Lost/Found Item'}
          </button>

          {showForm && (
            <ItemForm 
              onItemAdded={handleItemAdded}
              onCancel={() => setShowForm(false)}
            />
          )}

          {loading ? (
            <div className="loading">Loading items...</div>
          ) : (
            <ItemList 
              items={items} 
              onItemResolved={handleItemResolved}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

