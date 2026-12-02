import { useState } from 'react';

function DynamicList() {
  const [items, setItems] = useState([
    { id: 1, name: 'Apple', category: 'fruit' },
    { id: 2, name: 'Carrot', category: 'vegetable' },
    { id: 3, name: 'Banana', category: 'fruit' }
  ]);
  const [newItem, setNewItem] = useState('');

  // ONE single event handler on the parent <ul> (Event Delegation)
  const handleListClick = (e) => {
    // Find the closest list item element that was clicked
    const listItem = e.target.closest('li');
    if (!listItem) return;

    // Pull the ID and action directly off data attributes
    const itemId = parseInt(listItem.dataset.id);
    const action = e.target.dataset.action;

    if (action === 'delete') {
      setItems((prev) => prev.filter((item) => item.id !== itemId));
    } else if (action === 'edit') {
      const newName = prompt('Enter new name:');
      if (newName) {
        setItems((prev) =>
          prev.map((item) =>
            item.id === itemId ? { ...item, name: newName } : item
          )
        );
      }
    }
  };

  const addItem = () => {
    if (newItem.trim()) {
      setItems((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: newItem,
          category: 'other'
        }
      ]);
      setNewItem('');
    }
  };

  return (
    <div style={{ marginTop: '1rem' }}>
      {/* Input controls */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input
          type="text"
          className="input-field"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add new item"
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
        />
        <button className="btn-primary" onClick={addItem}>
          Add
        </button>
      </div>

      {/* Outer list catching ALL clicks inside it */}
      <ul
        onClick={handleListClick}
        style={{ listStyle: 'none', padding: 0, margin: 0 }}
      >
        {items.map((item) => (
          <li
            key={item.id}
            data-id={item.id}
            style={{
              padding: '10px',
              border: '1px solid #334155',
              borderRadius: '6px',
              margin: '8px 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.02)'
            }}
          >
            <span>
              {item.name} <small style={{ color: '#94a3b8' }}>({item.category})</small>
            </span>
            <div>
              <button
                data-action="edit"
                className="btn-primary"
                style={{ padding: '4px 8px', fontSize: '0.8rem', marginRight: '5px' }}
              >
                Edit
              </button>
              <button
                data-action="delete"
                className="btn-primary"
                style={{
                  padding: '4px 8px',
                  fontSize: '0.8rem',
                  backgroundColor: '#ef4444',
                  color: '#fff'
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DynamicList;