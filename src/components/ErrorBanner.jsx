import React from 'react';

const ErrorBanner = ({ message }) => {
  return (
    <div className="error-container">
      <p>{message || "Something went wrong. Please try again."}</p>
    </div>
  );
};

export default ErrorBanner;
