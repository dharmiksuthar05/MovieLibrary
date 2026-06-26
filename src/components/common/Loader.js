import React from 'react';

const Loader = () => {
  return (
    <div className="loader-container" id="loader">
      <div className="loader-content">
        <div className="loader-spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <span className="loader-icon">🎬</span>
        </div>
        <p className="loader-text">Loading movies...</p>
      </div>
    </div>
  );
};

export default Loader;
