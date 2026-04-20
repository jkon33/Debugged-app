import React, { useState, useEffect } from 'react';

function Counter({ initialCount = 0 }) {
  // FIXED: Ensure initialCount is a number
  const [count, setCount] = useState(() => {
    const parsed = Number(initialCount);
    return isNaN(parsed) ? 0 : parsed;
  });
  
  // FIXED: Sync with prop changes if initialCount updates
  useEffect(() => {
    const parsed = Number(initialCount);
    if (!isNaN(parsed) && parsed !== count) {
      setCount(parsed);
    }
  }, [initialCount]);

  // FIXED: Functional update for increment
  const increment = () => {
    setCount(prevCount => {
      const newCount = prevCount + 1;
      console.log(`Incremented: ${prevCount} → ${newCount}`);
      return newCount;
    });
  };
  
  // FIXED: Functional update with bounds checking
  const decrement = () => {
    setCount(prevCount => {
      const newCount = Math.max(0, prevCount - 1);
      console.log(`Decremented: ${prevCount} → ${newCount}`);
      return newCount;
    });
  };
  
  // FIXED: Reset uses initialCount prop
  const reset = () => {
    const parsed = Number(initialCount);
    const resetValue = isNaN(parsed) ? 0 : parsed;
    setCount(resetValue);
    console.log(`Reset to: ${resetValue}`);
  };

  // FIXED: Custom increment by amount
  const incrementBy = (amount) => {
    setCount(prevCount => prevCount + amount);
  };

  return (
    <div style={{ 
      marginTop: '20px', 
      padding: '15px', 
      border: '1px solid #17a2b8',
      borderRadius: '4px',
      backgroundColor: '#d1ecf1'
    }}>
      <h3 style={{ marginTop: 0 }}>Counter Component</h3>
      <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
        Count: <span style={{ color: '#007bff' }}>{count}</span>
      </p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button 
          onClick={decrement}
          style={{
            padding: '8px 16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          - Decrement
        </button>
        <button 
          onClick={reset}
          style={{
            padding: '8px 16px',
            backgroundColor: '#ffc107',
            color: '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Reset
        </button>
        <button 
          onClick={increment}
          style={{
            padding: '8px 16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          + Increment
        </button>
        <button 
          onClick={() => incrementBy(5)}
          style={{
            padding: '8px 16px',
            backgroundColor: '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          +5
        </button>
      </div>
      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
        Count cannot go below 0
      </p>
    </div>
  );
}

export default Counter;