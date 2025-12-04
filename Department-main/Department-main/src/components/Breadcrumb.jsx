import React from 'react';
import { useLocation } from 'react-router-dom';

const Breadcrumb = () => {
  const location = useLocation();
  const pathParts = location.pathname.split('/').filter(Boolean);

  return (
    <div className="text-sm text-gray-600 mb-2">
      Home / Department / Computer Engineering Department /{' '}
      <span className="text-black capitalize">{pathParts[pathParts.length - 1]?.replace('-', ' ')}</span>
    </div>
  );
};

export default Breadcrumb;
