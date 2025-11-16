
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center my-8">
      <div className="w-12 h-12 border-4 border-t-sky-500 border-r-sky-500 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
    </div>
  );
};
