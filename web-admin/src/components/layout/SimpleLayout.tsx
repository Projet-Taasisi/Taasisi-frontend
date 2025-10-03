import React from 'react';

interface SimpleLayoutProps {
  children: React.ReactNode;
}

const SimpleLayout: React.FC<SimpleLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-edu-gray-50">
      <main className="p-6">
        {children}
      </main>
    </div>
  );
};

export default SimpleLayout;
