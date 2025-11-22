import React, { useState, useRef, useEffect } from 'react';
import type { GeneratedImage } from '../types';
import { editImageWithPrompt } from '../services/geminiService';
import SpinnerIcon from './icons/SpinnerIcon';
import SparklesIcon from './icons/SparklesIcon';
import XIcon from './icons/XIcon';
import TrashIcon from './icons/TrashIcon';
import type { FileData } from '../utils/fileUtils';

interface ImageEditorProps {
  image: GeneratedImage;
  onEditComplete: (newImage: GeneratedImage) => void;
  onClose: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ image, onEditComplete, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  
  // Inpainting state
  const [isMaskMode, setIsMaskMode] = useState(false);
  const [brushSize, setBrushSize] = useState(20);
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasMask, setHasMask] = useState(false);

  const currentDisplayImage = editedImage ? `data:image/png;base64,${editedImage}` : `data:image/png;base64,${image.base64Image}`;

  // Reset mask when switching modes or images
  useEffect(() => {
      if (canvasRef.current && containerRef.current) {
          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          if (ctx) {
             ctx.clearRect(0, 0, canvas.width, canvas.height);
             setHasMask(false);
          }
      }
  }, [editedImage]);

  // Resize canvas to match image dimensions on load/resize
  useEffect(() => {
    if (isMaskMode && containerRef.current && canvasRef.current) {
        const img = containerRef.current.querySelector('img');
        if (img) {
            const updateCanvasSize = () => {
                if (canvasRef.current && img) {
                    canvasRef.current.width = img.clientWidth;
                    canvasRef.current.height = img.clientHeight;
                }
            };
            // Wait for image to be rendered
            if (img.complete) updateCanvasSize();
            else img.onload = updateCanvasSize;
            
            window.addEventListener('resize', updateCanvasSize);
            return () => window.removeEventListener('resize', updateCanvasSize);
        }
    }
  }, [isMaskMode, currentDisplayImage]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
      if (!isMaskMode) return;
      setIsDrawing(true);
      draw(e);
  };

  const stopDrawing = () => {
      setIsDrawing(false);
      if (canvasRef.current) {
         const ctx = canvasRef.current.getContext('2d');
         // Simplified check if canvas is not empty
         setHasMask(true); 
      }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
      if (!isDrawing || !isMaskMode || !canvasRef.current) return;
      
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      let clientX, clientY;

      if ('touches' in e) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
      } else {
          clientX = (e as React.MouseEvent).clientX;
          clientY = (e as React.MouseEvent).clientY;
      }

      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // Draw semi-transparent red for visual feedback
      ctx.strokeStyle = 'rgba(255, 0, 0, 0.5)';
      
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
  };
  
  const clearMask = () => {
      if (canvasRef.current) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
              ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
              setHasMask(false);
          }
      }
  };

  const getMaskImage = async (): Promise<FileData | undefined> => {
      if (!hasMask || !canvasRef.current) return undefined;
      
      // Create a temporary canvas to generate the black-and-white mask
      const canvas = canvasRef.current;
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const ctx = tempCanvas.getContext('2d');
      if (!ctx) return undefined;

      // 1. Fill background with black (unmasked areas)
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
      
      // 2. Draw the red mask onto the black background
      ctx.drawImage(canvas, 0, 0);
      
      // 3. Convert non-black pixels to white (masked areas)
      const imageData = ctx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
          // If pixel is not pure black (meaning it has some red from user drawing)
          if (data[i] > 0 || data[i+1] > 0 || data[i+2] > 0) {
              data[i] = 255;     // R
              data[i+1] = 255;   // G
              data[i+2] = 255;   // B
              data[i+3] = 255;   // Alpha
          }
      }
      ctx.putImageData(imageData, 0, 0);

      const base64 = tempCanvas.toDataURL('image/png').split(',')[1];
      return { base64, mimeType: 'image/png' };
  };

  const handleEdit = async () => {
    if (!prompt.trim()) {
      setError('Bitte geben Sie eine Bearbeitungsanweisung ein.');
      return;
    }
    setIsLoading(true);
    setError(null);
    
    try {
      const maskFile = await getMaskImage();
      
      const newBase64 = await editImageWithPrompt({
        inputImages: [{ base64: editedImage || image.base64Image, mimeType: 'image/png' }],
        prompt: prompt,
        maskImage: maskFile
      });
      setEditedImage(newBase64);
      // Clear mask after successful edit
      clearMask();
      setIsMaskMode(false);
    } catch (e: any) {
      setError(e.message || 'Fehler bei der Bildbearbeitung. Bitte versuchen Sie es erneut.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (editedImage) {
      onEditComplete({
        ...image,
        id: new Date().toISOString(), // new id for the edited image
        base64Image: editedImage,
        prompt: `${image.prompt} (bearbeitet: ${prompt})`
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-900/80 border border-white/10 text-white rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-xl font-semibold">Bild bearbeiten</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-2 rounded-full -mr-2 -mt-2">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex-grow p-4 overflow-y-auto flex flex-col lg:flex-row gap-6">
          {/* Image Container */}
          <div className="lg:w-2/3 flex flex-col gap-2">
              <div 
                ref={containerRef}
                className="relative flex-shrink-0 flex items-center justify-center bg-black/40 rounded-lg overflow-hidden border border-gray-700 min-h-[300px]"
                style={{ touchAction: 'none' }} // Prevent scrolling while drawing
              >
                <img 
                    src={currentDisplayImage} 
                    alt="Zu bearbeitendes Bild" 
                    className="max-w-full max-h-[60vh] object-contain pointer-events-none select-none" 
                />
                {isMaskMode && (
                    <canvas
                        ref={canvasRef}
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                        onTouchStart={startDrawing}
                        onTouchMove={draw}
                        onTouchEnd={stopDrawing}
                        className="absolute top-0 left-0 cursor-crosshair touch-none"
                    />
                )}
              </div>
              
              <div className="flex justify-between items-center bg-gray-800/50 p-2 rounded-md">
                  <div className="flex items-center gap-4">
                     <label className="flex items-center gap-2 cursor-pointer select-none">
                        <div className="relative">
                            <input 
                                type="checkbox" 
                                className="sr-only" 
                                checked={isMaskMode} 
                                onChange={() => setIsMaskMode(!isMaskMode)} 
                            />
                            <div className={`w-10 h-6 rounded-full transition-colors ${isMaskMode ? 'bg-amber-600' : 'bg-gray-600'}`}></div>
                            <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${isMaskMode ? 'translate-x-4' : ''}`}></div>
                        </div>
                        <span className="text-sm font-medium text-gray-300">Inpainting (Maske)</span>
                     </label>
                     
                     {isMaskMode && (
                         <div className="flex items-center gap-2 ml-4">
                             <span className="text-xs text-gray-400">Pinsel:</span>
                             <input 
                                type="range" 
                                min="5" 
                                max="100" 
                                value={brushSize} 
                                onChange={(e) => setBrushSize(Number(e.target.value))}
                                className="w-24 h-1.5 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-amber-500"
                             />
                         </div>
                     )}
                  </div>
                  
                  {hasMask && isMaskMode && (
                      <button 
                        onClick={clearMask}
                        className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded hover:bg-red-900/20"
                      >
                          <TrashIcon className="w-4 h-4" />
                          Maske löschen
                      </button>
                  )}
              </div>
          </div>

          {/* Controls Container */}
          <div className="lg:w-1/3 flex flex-col gap-4">
            <div>
              <label htmlFor="edit-prompt" className="block text-sm font-medium text-gray-300 mb-2">
                Bearbeitungsanweisung {isMaskMode ? '(nur für den markierten Bereich)' : '(für das ganze Bild)'}
              </label>
              <textarea
                id="edit-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={isMaskMode ? "z.B. 'Mach die Haare blond' oder 'Füge eine Sonnenbrille hinzu'" : "z.B. 'Füge einen Hut hinzu' oder 'Mach den Himmel rot'"}
                className="w-full p-3 bg-gray-800/80 border border-gray-600 rounded-md focus:ring-amber-500 focus:border-amber-500 resize-y min-h-[120px] text-base"
                rows={5}
                disabled={isLoading}
              />
            </div>
            
            <button
              onClick={handleEdit}
              disabled={isLoading || !prompt.trim()}
              className="w-full flex justify-center items-center gap-2 px-4 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-md disabled:bg-amber-900/50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? <SpinnerIcon /> : <SparklesIcon />}
              <span>{isMaskMode && hasMask ? 'Maskierten Bereich bearbeiten' : 'Bild bearbeiten'}</span>
            </button>
            
            {error && (
                <div className="p-3 bg-red-900/30 border border-red-800/50 rounded text-red-200 text-sm">
                    {error}
                </div>
            )}
            
            {editedImage && (
              <div className="mt-auto pt-6 border-t border-gray-700">
                 <p className="text-sm text-gray-400 mb-3">Zufrieden mit dem Ergebnis?</p>
                <button
                  onClick={handleSave}
                  className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md shadow-lg shadow-green-900/20 transition-all"
                >
                  Als neues Bild speichern
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;