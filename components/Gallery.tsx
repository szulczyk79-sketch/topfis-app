
// FIX: Update Gallery component logic and props to correctly render items and loading states.
import React from 'react';
import type { GeneratedImage } from '../types';
import GalleryItem from './GalleryItem';
import GallerySkeletonItem from './GallerySkeletonItem';

interface GalleryProps {
  items: GeneratedImage[];
  isLoading: boolean;
  loadingCount?: number;
  onEditItem: (item: GeneratedImage) => void;
  onDeleteItem: (id: string) => void;
  onViewItem: (item: GeneratedImage) => void;
  onReuseSettings?: (item: GeneratedImage) => void;
}

const Gallery: React.FC<GalleryProps> = ({ items, isLoading, loadingCount = 1, onEditItem, onDeleteItem, onViewItem, onReuseSettings }) => {
  if (items.length === 0 && !isLoading) {
    return (
       <div className="text-center py-16 text-gray-500">
         <h3 className="text-lg font-medium">Deine Galerie ist leer</h3>
         <p className="mt-1 text-sm">Erstellte Bilder werden hier angezeigt.</p>
       </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {items.map((item) => (
        <GalleryItem 
            key={item.id} 
            item={item} 
            onEdit={onEditItem} 
            onDelete={onDeleteItem} 
            onView={onViewItem} 
            onReuseSettings={onReuseSettings}
        />
      ))}
      {isLoading && Array.from({ length: loadingCount }).map((_, index) => (
        <GallerySkeletonItem key={`skeleton-${index}`} />
      ))}
    </div>
  );
};

export default Gallery;
