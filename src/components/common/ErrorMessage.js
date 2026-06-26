import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-container" id="error-message">
      <div className="error-content text-center">
        <div className="error-icon mb-3">⚠️</div>
        <h4 className="error-title">Oops! Something went wrong</h4>
        <p className="error-text text-muted">{message || 'An unexpected error occurred.'}</p>
        {onRetry && (
          <button className="btn btn-primary mt-3" onClick={onRetry} id="btn-retry">
            <i className="bi bi-arrow-clockwise me-2"></i>Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
