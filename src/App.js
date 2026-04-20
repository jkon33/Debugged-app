import React, { useState } from 'react';
import UserList from './UserList';
import UserProfile from './UserProfile';
import Counter from './Counter';

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', age: 25, active: true },
    { id: 2, name: 'Jane Smith', age: 30, active: false },
    { id: 3, name: 'Bob Johnson', age: 28, active: true }
  ]);
  
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  // FIXED: Proper state update with functional update and correct logging
  const addUser = () => {
    const newUser = { 
      id: Date.now(), // Better than users.length + 1
      name: 'New User', 
      age: 20, 
      active: true 
    };
    setUsers(prevUsers => {
      const updatedUsers = [...prevUsers, newUser];
      console.log('User added:', updatedUsers);
      return updatedUsers;
    });
  };

  // FIXED: Immutable state update - no direct mutation
  const toggleUserActive = (userId) => {
    setUsers(prevUsers => 
      prevUsers.map(user =>
        user.id === userId 
          ? { ...user, active: !user.active }
          : user
      )
    );
  };

  // FIXED: Proper user selection with validation
  const selectUser = (userId) => {
    const userExists = users.some(user => user.id === userId);
    if (userExists) {
      setSelectedUserId(userId);
      setShowProfile(true);
    } else {
      console.error('User not found:', userId);
    }
  };

  // FIXED: Close profile handler
  const closeProfile = () => {
    setShowProfile(false);
    setSelectedUserId(null);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>User Management Dashboard</h1>
      
      {/* FIXED: UserList component with proper props */}
      <UserList 
        users={users} 
        onToggleActive={toggleUserActive}
        onSelectUser={selectUser}
      />
      
      <button 
        onClick={addUser}
        style={{
          marginTop: '10px',
          padding: '8px 16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Add New User
      </button>
      
      {/* FIXED: Conditional rendering with correct prop name and proper closing */}
      {showProfile && selectedUserId && (
        <UserProfile 
          userId={selectedUserId} 
          users={users}
          onClose={closeProfile}
        />
      )}
      
      {/* FIXED: Passing number instead of string */}
      <Counter initialCount={5} />
    </div>
  );
}

export default App;