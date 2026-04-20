import React from 'react';

function UserList({ users = [], onToggleActive, onSelectUser }) {
  // FIXED: Added error handling for undefined users
  if (!users || users.length === 0) {
    return (
      <div>
        <h2>User List (0 users)</h2>
        <p>No users available. Click "Add New User" to create one.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>User List ({users.length} users)</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {/* FIXED: Using unique user.id as key instead of index */}
        {users.map(user => (
          <li 
            key={user.id} 
            style={{ 
              marginBottom: '10px', 
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: '#f9f9f9'
            }}
          >
            <strong>{user.name}</strong> - Age: {user.age}
            <span style={{ 
              marginLeft: '10px', 
              padding: '2px 6px',
              borderRadius: '3px',
              backgroundColor: user.active ? '#d4edda' : '#f8d7da',
              color: user.active ? '#155724' : '#721c24',
              fontSize: '12px'
            }}>
              {user.active ? 'Active' : 'Inactive'}
            </span>
            <div style={{ marginTop: '5px' }}>
              <button 
                onClick={() => onToggleActive(user.id)}
                style={{ 
                  marginRight: '10px',
                  padding: '5px 10px',
                  backgroundColor: '#ffc107',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
              >
                Toggle Active
              </button>
              <button 
                onClick={() => onSelectUser(user.id)}
                style={{ 
                  padding: '5px 10px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
              >
                View Profile
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;