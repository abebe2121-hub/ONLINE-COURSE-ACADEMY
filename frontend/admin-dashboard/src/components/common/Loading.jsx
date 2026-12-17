
import React from 'react';

function Loading({ message = 'Loading, please wait...' }) {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>{message}</p>
    </div>
  );
}

export default Loading;
