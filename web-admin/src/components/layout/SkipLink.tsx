import React from 'react';

const SkipLink: React.FC = () => {
  return (
    <a 
      href="#main-content" 
      className="skip-link"
      onFocus={(e) => e.currentTarget.scrollIntoView()}
    >
      Aller au contenu principal
    </a>
  );
};

export default SkipLink;
