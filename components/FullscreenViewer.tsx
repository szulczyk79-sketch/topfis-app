
import React, { useEffect } from 'react';
import type { GeneratedImage } from '../types';
import XIcon from './icons/XIcon';

interface FullscreenViewerProps {
  image: GeneratedImage;
  onClose: () => void;
}

const Tag: React.FC<{ children: React.ReactNode; isPrimary?: boolean }> = ({ children, isPrimary }) => (
    <span className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
        isPrimary 
            ? 'bg-amber-500/80 text-amber-100' 
            : 'bg-gray-700/80 text-gray-200'
    }`}>
        {children}
    </span>
);


const FullscreenViewer: React.FC<FullscreenViewerProps> = ({ image, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = ''; // Restore scrolling
    };
  }, [onClose]);

  const imageUrl = `data:image/png;base64,${image.base64Image}`;
  const hasCustomBodyShape = image.bust !== 50 || image.waist !== 50 || image.hips !== 50 || image.buttocks !== 50 || image.thighs !== 50 || image.upperArms !== 50 || image.shoulders !== 50;

  return (
    <div
      className="fixed inset-0 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fullscreen-prompt"
    >
      <div className="relative w-full h-full flex flex-col gap-4" onClick={(e) => e.stopPropagation()}>
        
        <div className="flex-1 min-h-0 flex items-center justify-center w-full">
             <img
                src={imageUrl}
                alt={image.prompt}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
             />
        </div>

        <div className="flex-shrink-0 w-full max-h-[30vh] overflow-y-auto bg-gray-900/80 border border-gray-700/50 p-4 rounded-xl backdrop-blur-md">
            <div className="max-w-4xl mx-auto text-center">
                <p id="fullscreen-prompt" className="text-lg text-white font-medium mb-3 leading-relaxed">{image.prompt}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                {image.artist && <Tag isPrimary>Künstler: {image.artist}</Tag>}
                {image.depressionSituation && <Tag isPrimary>Szenario: {image.depressionSituation}</Tag>}
                {image.videoGameStyle && <Tag isPrimary>Spiel: {image.videoGameStyle}</Tag>}
                {image.cinematicStyle && <Tag isPrimary>Film: {image.cinematicStyle}</Tag>}
                {image.metaToken && <Tag>{image.metaToken}</Tag>}
                {image.artisticStyle && <Tag>{image.artisticStyle}</Tag>}
                {image.shotType && <Tag>{image.shotType}</Tag>}
                {image.clothingStyle && <Tag>{image.clothingStyle}</Tag>}
                {image.extremeShadow 
                    ? <Tag>Schatten: {image.extremeShadow}</Tag> 
                    : (image.shadowStyle && <Tag>Schatten: {image.shadowStyle}</Tag>)
                }
                {image.colorStyle && <Tag>{image.colorStyle}</Tag>}
                {image.gender && <Tag>Geschlecht: {image.gender}</Tag>}
                {image.age && <Tag>Alter: {image.age}</Tag>}
                {image.height && <Tag>Größe: {image.height}</Tag>}
                {image.muscleMass && <Tag>Muskeln: {image.muscleMass}</Tag>}
                {image.bodyFat && <Tag>Körperfett: {image.bodyFat}</Tag>}
                {hasCustomBodyShape && <Tag>Körperform angepasst</Tag>}
                {image.specialFeatures && <Tag>{image.specialFeatures}</Tag>}
            </div>
          </div>
        </div>

      </div>
      <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-800/50 hover:bg-gray-700 rounded-full text-white transition-colors z-50 border border-white/10"
          title="Schließen (Esc)"
          aria-label="Schließen"
        >
          <XIcon className="w-6 h-6" />
      </button>
    </div>
  );
};

export default FullscreenViewer;