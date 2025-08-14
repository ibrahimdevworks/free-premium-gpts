import React from 'react';

const AdPlaceholder = ({ size = '300x250', label = 'Advertisement', className = '' }) => {
  const sizeClasses = {
    '300x250': 'w-[300px] h-[250px]',
    '728x90': 'w-[728px] h-[90px]',
    '160x600': 'w-[160px] h-[600px]',
    '320x50': 'w-[320px] h-[50px]'
  };

  return (
    <div className={`${sizeClasses[size] || sizeClasses['300x250']} ${className}`}>
      <div className="w-full h-full border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="text-sm font-medium">AdSense {size}</div>
          <div className="text-xs mt-1">{label}</div>
          <div className="text-xs mt-2 text-gray-400">
            Replace with actual AdSense code
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdPlaceholder;