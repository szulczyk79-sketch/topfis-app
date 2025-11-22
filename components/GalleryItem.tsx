
import React, { useState } from 'react';
import type { GeneratedImage } from '../types';
import { generateHtmlBlob } from '../utils/fileUtils';
import DownloadIcon from './icons/DownloadIcon';
import CopyIcon from './icons/CopyIcon';
import SparklesIcon from './icons/SparklesIcon';
import FileTextIcon from './icons/FileTextIcon';
import LinkIcon from './icons/LinkIcon';
import TrashIcon from './icons/TrashIcon';
import RefreshIcon from './icons/RefreshIcon';

interface GalleryItemProps {
  item: GeneratedImage;
  onEdit?: (item: GeneratedImage) => void;
  onDelete?: (id: string) => void;
  onView?: (item: GeneratedImage) => void;
  onReuseSettings?: (item: GeneratedImage) => void;
}

const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <span className="inline-block bg-gray-700/80 rounded-full px-2 py-0.5 text-xs font-medium text-gray-300">
        {children}
    </span>
);

const GalleryItem: React.FC<GalleryItemProps> = ({ item, onEdit, onDelete, onView, onReuseSettings }) => {
  const imageUrl = `data:image/png;base64,${item.base64Image}`;
  const [copied, setCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const handleDownloadImage = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `gemini-image-${item.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadDocs = () => {
    const blob = generateHtmlBlob(item);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gemini-docs-${item.id}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  
  const getFullPromptText = () => {
    const parts: string[] = [`Prompt: ${item.prompt}`];
    if (item.artist) parts.push(`Künstler: ${item.artist}`);
    if (item.depressionSituation) parts.push(`Szenario: ${item.depressionSituation}`);
    if (item.videoGameStyle) parts.push(`Videospiel-Stil: ${item.videoGameStyle}`);
    if (item.cinematicStyle) parts.push(`Filmstil: ${item.cinematicStyle}`);
    if (item.metaToken) parts.push(`Stil-Token: ${item.metaToken}`);
    if (item.artisticStyle) parts.push(`Stil: ${item.artisticStyle}`);
    if (item.shotType) parts.push(`Kamera: ${item.shotType}`);
    if (item.clothingStyle) parts.push(`Kleidung: ${item.clothingStyle}`);
    if (item.extremeShadow) {
      parts.push(`Schattenmuster: ${item.extremeShadow}`);
    } else if (item.shadowStyle) {
      parts.push(`Schatten: ${item.shadowStyle}`);
    }
    if (item.colorStyle) parts.push(`Farbe: ${item.colorStyle}`);
    if (item.gender) parts.push(`Geschlecht: ${item.gender}`);
    if (item.age) parts.push(`Alter: ${item.age}`);
    if (item.height) parts.push(`Größe: ${item.height}`);
    if (item.muscleMass) parts.push(`Muskelmasse: ${item.muscleMass}`);
    if (item.bodyFat) parts.push(`Körperfett: ${item.bodyFat}`);
    if (item.bust) parts.push(`Oberweite: ${item.bust}`);
    if (item.waist) parts.push(`Taille: ${item.waist}`);
    if (item.hips) parts.push(`Hüfte: ${item.hips}`);
    if (item.buttocks) parts.push(`Po: ${item.buttocks}`);
    if (item.thighs) parts.push(`Oberschenkel: ${item.thighs}`);
    if (item.upperArms) parts.push(`Oberarme: ${item.upperArms}`);
    if (item.shoulders) parts.push(`Schultern: ${item.shoulders}`);
    if (item.specialFeatures) parts.push(`Merkmale: ${item.specialFeatures}`);
    if (item.negativePrompt) parts.push(`Negativ: ${item.negativePrompt}`);
    return parts.join(' | ');
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(getFullPromptText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    const params = new URLSearchParams();
    params.set('prompt', item.prompt);
    if (item.negativePrompt) params.set('negativePrompt', item.negativePrompt);
    if (item.artist) params.set('artist', item.artist);
    if (item.depressionSituation) params.set('depressionSituation', item.depressionSituation);
    if (item.cinematicStyle) params.set('cinematicStyle', item.cinematicStyle);
    if (item.videoGameStyle) params.set('videoGameStyle', item.videoGameStyle);
    if (item.metaToken) params.set('metaToken', item.metaToken);
    if (item.artisticStyle) params.set('artisticStyle', item.artisticStyle);
    if (item.clothingStyle) params.set('clothingStyle', item.clothingStyle);
    if (item.shotType) params.set('shotType', item.shotType);
    if (item.shadowStyle) params.set('shadowStyle', item.shadowStyle);
    if (item.extremeShadow) params.set('extremeShadow', item.extremeShadow);
    if (item.colorStyle) params.set('colorStyle', item.colorStyle);
    if (item.gender) params.set('gender', item.gender);
    if (item.age) params.set('age', item.age);
    if (item.height) params.set('height', item.height);
    if (item.muscleMass) params.set('muscleMass', item.muscleMass);
    if (item.bodyFat) params.set('bodyFat', item.bodyFat);
    if (item.bust) params.set('bust', item.bust.toString());
    if (item.waist) params.set('waist', item.waist.toString());
    if (item.hips) params.set('hips', item.hips.toString());
    if (item.buttocks) params.set('buttocks', item.buttocks.toString());
    if (item.thighs) params.set('thighs', item.thighs.toString());
    if (item.upperArms) params.set('upperArms', item.upperArms.toString());
    if (item.shoulders) params.set('shoulders', item.shoulders.toString());
    if (item.specialFeatures) params.set('specialFeatures', item.specialFeatures);
    
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    
    navigator.clipboard.writeText(shareUrl);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };
  
  const hasCustomBodyShape = item.bust !== 50 || item.waist !== 50 || item.hips !== 50 || item.buttocks !== 50 || item.thighs !== 50 || item.upperArms !== 50 || item.shoulders !== 50;

  return (
    <div className="group relative bg-black/30 backdrop-blur-sm border border-white/10 rounded-lg shadow-lg overflow-hidden flex flex-col">
      <div 
        className="aspect-square w-full overflow-hidden cursor-pointer bg-black/50 relative flex items-center justify-center"
        onClick={() => onView && onView(item)}
      >
        <img
          src={imageUrl}
          alt={item.prompt}
          className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
       <div className="p-4 flex flex-col flex-grow">
          <p className="text-sm text-gray-300 line-clamp-2 flex-grow">{item.prompt}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
              {item.artist && <Tag>{item.artist}</Tag>}
              {item.depressionSituation && <Tag>Szenario: {item.depressionSituation}</Tag>}
              {item.videoGameStyle && <Tag>{item.videoGameStyle}</Tag>}
              {item.cinematicStyle && <Tag>{item.cinematicStyle}</Tag>}
              {item.metaToken && <Tag>{item.metaToken}</Tag>}
              {item.artisticStyle && <Tag>{item.artisticStyle}</Tag>}
              {item.shotType && <Tag>{item.shotType}</Tag>}
              {item.clothingStyle && <Tag>{item.clothingStyle}</Tag>}
              {item.extremeShadow ? <Tag>{item.extremeShadow}</Tag> : (item.shadowStyle && <Tag>{item.shadowStyle}</Tag>)}
              {item.colorStyle && <Tag>{item.colorStyle}</Tag>}
              {item.age && <Tag>{item.age}</Tag>}
              {hasCustomBodyShape && <Tag>Körperform</Tag>}
              {item.muscleMass && <Tag>{item.muscleMass}</Tag>}
              {item.bodyFat && <Tag>{item.bodyFat}</Tag>}
          </div>
       </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <div className="flex items-center justify-end gap-2">
          {onDelete && (
             <button
                title="Löschen"
                onClick={() => onDelete(item.id)}
                className="p-2 rounded-full bg-red-800/80 hover:bg-red-700 text-white transition-all mr-auto"
             >
                <TrashIcon className="w-5 h-5" />
             </button>
          )}
          
          {onReuseSettings && (
             <button
                title="Einstellungen für neuen Prompt übernehmen"
                onClick={() => onReuseSettings(item)}
                className="p-2 rounded-full bg-blue-600/80 hover:bg-blue-500 text-white transition-all"
             >
                <RefreshIcon className="w-5 h-5" />
             </button>
          )}

          <button
            title={shareCopied ? "Link kopiert!" : "Prompt teilen"}
            onClick={handleShare}
            className="p-2 rounded-full bg-gray-700/60 hover:bg-gray-600/90 text-white transition-all"
          >
            <LinkIcon className="w-5 h-5" />
          </button>
          <button
            title={copied ? "Kopiert!" : "Alle Details kopieren"}
            onClick={handleCopyPrompt}
            className="p-2 rounded-full bg-gray-700/60 hover:bg-gray-600/90 text-white transition-all"
          >
            <CopyIcon className="w-5 h-5" />
          </button>
          <button
            title="Dokumentation herunterladen"
            onClick={handleDownloadDocs}
            className="p-2 rounded-full bg-gray-700/60 hover:bg-gray-600/90 text-white transition-all"
          >
            <FileTextIcon className="w-5 h-5" />
          </button>
          <button
            title="Bild herunterladen"
            onClick={handleDownloadImage}
            className="p-2 rounded-full bg-gray-700/60 hover:bg-gray-600/90 text-white transition-all"
          >
            <DownloadIcon className="w-5 h-5" />
          </button>
          {onEdit && (
            <button
                title="Bearbeiten"
                onClick={() => onEdit(item)}
                className="p-2 rounded-full bg-amber-600/80 hover:bg-amber-500 text-white transition-all"
            >
                <SparklesIcon className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GalleryItem;