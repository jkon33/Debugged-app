import React, { useState, useEffect } from 'react';

function UserProfile({ userId, users, onClose }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // FIXED: Added proper dependencies and error handling
  useEffect(() => {
    setLoading(true);
    setError(null);
    
    // Simulate async operation
    const timeoutId = setTimeout(() => {
      const foundUser = users.find(u => u.id === userId);
      if (foundUser) {
        setUser(foundUser);
        setError(null);
      } else {
        setUser(null);
        setError(`User with ID ${userId} not found`);
      }
      setLoading(false);
    }, 500); // Simulated delay for realism
    
    // FIXED: Cleanup function to prevent memory leaks
    return () => clearTimeout(timeoutId);
  }, [userId, users]); // FIXED: Added 'users' to dependency array

  // FIXED: Loading state with better UI
  if (loading) {
    return (
      <div style={{ 
        border: '1px solid #ccc', 
        padding: '15px', 
        marginTop: '20px',
        borderRadius: '4px',
        textAlign: 'center'
      }}>
        <p>Loading profile...</p>
      </div>
    );
  }

  // FIXED: Error state handling
  if (error) {
    return (
      <div style={{ 
        border: '1px solid #dc3545', 
        padding: '15px', 
        marginTop: '20px',
        borderRadius: '4px',
        backgroundColor: '#f8d7da',
        color: '#721c24'
      }}>
        <h3>Error</h3>
        <p>{error}</p>
        <button 
          onClick={onClose}
          style={{
            padding: '5px 10px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          Close
        </button>
      </div>
    );
  }

  // FIXED: Null safety with optional chaining and fallback values
  if (!user) {
    return (
      <div style={{ 
        border: '1px solid #ccc', 
        padding: '15px', 
        marginTop: '20px',
        borderRadius: '4px'
      }}>
        <p>User not found</p>
        <button onClick={onClose}>Close</button>
      </div>
    );
  }

  return (
    <div style={{ 
      border: '1px solid #28a745', 
      padding: '15px', 
      marginTop: '20px',
      borderRadius: '4px',
      backgroundColor: '#d4edda',
      animation: 'fadeIn 0.3s ease-in'
    }}>
      <h3 style={{ marginTop: 0 }}>User Profile</h3>
      <p><strong>Name:</strong> {user.name || 'N/A'}</p>
      <p><strong>Age:</strong> {user.age || 'N/A'}</p>
      <p><strong>Status:</strong> 
        <span style={{ 
          marginLeft: '5px',
          fontWeight: 'bold',
          color: user.active ? '#28a745' : '#dc3545'
        }}>
          {user.active ? 'Active' : 'Inactive'}
        </span>
      </p>
      <p><strong>User ID:</strong> {user.id}</p>
      <button 
        onClick={onClose}
        style={{ 
          padding: '5px 10px',
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '3px',
          cursor: 'pointer'
        }}
      >
        Close Profile
      </button>
    </div>
  );
}

export default UserProfile;