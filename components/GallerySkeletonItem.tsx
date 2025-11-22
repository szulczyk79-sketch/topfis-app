import React from 'react';

const GallerySkeletonItem: React.FC = () => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg shadow-lg overflow-hidden flex flex-col">
      <div className="animate-pulse flex flex-col h-full">
        <div className="aspect-square w-full bg-gray-700"></div>
        <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
          <div className="space-y-2">
            <div className="h-3 bg-gray-700 rounded w-5/6"></div>
            <div className="h-3 bg-gray-700 rounded w-3/4"></div>
            <div className="h-3 bg-gray-700 rounded w-4/6"></div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2 mt-4">
            <div className="h-8 bg-gray-700 rounded flex-grow"></div>
            <div className="h-8 bg-gray-700 rounded flex-grow"></div>
            <div className="h-8 bg-gray-700 rounded flex-grow"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GallerySkeletonItem;
