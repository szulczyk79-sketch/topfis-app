
// FIX: Corrected invalid React import and replaced incorrect alias 'a' with 'React' for hooks.
import React from 'react';
import type { GeneratedImage, Suggestion } from './types';
import type { FileData } from './utils/fileUtils';
import { fileToData } from './utils/fileUtils';
import { editImageWithPrompt, getEditSuggestions, getRandomPromptIdea, constructFinalPrompt } from './services/geminiService';
import { initDB, saveImageToDB, getImagesFromDB, deleteImageFromDB } from './utils/db';
import Gallery from './components/Gallery';
import ImageEditor from './components/ImageEditor';
import FullscreenViewer from './components/FullscreenViewer';
import SparklesIcon from './components/icons/SparklesIcon';
import UploadIcon from './components/icons/UploadIcon';
import XIcon from './components/icons/XIcon';
import MetaTokenSelector from './components/MetaTokenSelector';
import { clothingStyles } from './data/clothingStyles';
import { shotTypes } from './data/shotTypes';
import { shadowStyles } from './data/shadowStyles';
import { extremeShadows } from './data/extremeShadows';
import { colorStyles } from './data/colorStyles';
import { metaTokens } from './data/metaTokens';
import { artisticStyles } from './data/artisticStyles';
import { artists } from './data/artists'; // Import Artists
import { depressionSituations } from './data/depressionSituations'; // Import Depression Situations
import { referenceStyles } from './data/cinematicStyles';
import * as bodyOptions from './data/bodyShapeOptions';
import LightbulbIcon from './components/icons/LightbulbIcon';
import SpinnerIcon from './components/icons/SpinnerIcon';
import LoadingOverlay from './components/LoadingOverlay';
import SuggestionSkeleton from './components/SuggestionSkeleton';
import Dropdown from './components/Dropdown';
import RefreshIcon from './components/icons/RefreshIcon';
import Accordion from './components/Accordion';
import BodyShapeEditor from './components/BodyShapeEditor';
import PromptBuilder from './components/PromptBuilder';
import DiceIcon from './components/icons/DiceIcon';
import AnimatedBackground from './components/AnimatedBackground';
import FinalPromptPreview from './components/FinalPromptPreview';


const App: React.FC = () => {
  // Form state
  const [prompt, setPrompt] = React.useState('');
  const [negativePrompt, setNegativePrompt] = React.useState('');
  const [metaToken, setMetaToken] = React.useState('');
  const [artisticStyle, setArtisticStyle] = React.useState('');
  const [artist, setArtist] = React.useState(''); // Artist state
  const [depressionSituation, setDepressionSituation] = React.useState(''); // Depression Situation state
  const [cinematicStyle, setCinematicStyle] = React.useState('');
  const [videoGameStyle, setVideoGameStyle] = React.useState('');
  const [clothingStyle, setClothingStyle] = React.useState('');
  const [shotType, setShotType] = React.useState('');
  const [shadowStyle, setShadowStyle] = React.useState('');
  const [extremeShadow, setExtremeShadow] = React.useState('');
  const [colorStyle, setColorStyle] = React.useState('');
  const [image1, setImage1] = React.useState<FileData | null>(null);
  const [image2, setImage2] = React.useState<FileData | null>(null);
  const [isDraggingOver1, setIsDraggingOver1] = React.useState(false);
  const [isDraggingOver2, setIsDraggingOver2] = React.useState(false);
  // Body shape states
  const [gender, setGender] = React.useState('');
  const [height, setHeight] = React.useState('');
  const [age, setAge] = React.useState('');
  const [muscleMass, setMuscleMass] = React.useState('');
  const [bodyFat, setBodyFat] = React.useState('');
  const [specialFeatures, setSpecialFeatures] = React.useState('');
  // Interactive body shape states
  const [bust, setBust] = React.useState(50);
  const [waist, setWaist] = React.useState(50);
  const [hips, setHips] = React.useState(50);
  const [buttocks, setButtocks] = React.useState(50);
  const [thighs, setThighs] = React.useState(50);
  const [upperArms, setUpperArms] = React.useState(50);
  const [shoulders, setShoulders] = React.useState(50);


  // App state
  const [galleryItems, setGalleryItems] = React.useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isGalleryLoading, setIsGalleryLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [editingImage, setEditingImage] = React.useState<GeneratedImage | null>(null);
  const [fullscreenImage, setFullscreenImage] = React.useState<GeneratedImage | null>(null);
  const [isExpertMode, setIsExpertMode] = React.useState(false);
  const [isApiKeyReady, setIsApiKeyReady] = React.useState(false);
  
  // States for suggestions
  const [suggestions, setSuggestions] = React.useState<Suggestion[]>([]);
  const [isSuggesting, setIsSuggesting] = React.useState(false);
  const [suggestionError, setSuggestionError] = React.useState<string | null>(null);
  const [isGeneratingRandomPrompt, setIsGeneratingRandomPrompt] = React.useState(false);
  const [isFlashing, setIsFlashing] = React.useState(false);

  const generationMessages = [
    'KI-Modell wird initialisiert...',
    'Male mit Pixeln...',
    'Kreativität wird entfesselt...',
    'Fast fertig...',
  ];

  // Init DB and load images
  React.useEffect(() => {
    const loadGallery = async () => {
        try {
            await initDB();
            const items = await getImagesFromDB();
            setGalleryItems(items);
        } catch (e) {
            console.error("Fehler beim Laden der Galerie:", e);
            setError("Galerie konnte nicht geladen werden.");
        } finally {
            setIsGalleryLoading(false);
        }
    };
    loadGallery();
  }, []);

  // Check for API key on mount
  React.useEffect(() => {
    const checkApiKey = async () => {
        if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
            const hasKey = await window.aistudio.hasSelectedApiKey();
            setIsApiKeyReady(hasKey);
        } else {
            // If aistudio is not available, assume key is set and proceed.
            setIsApiKeyReady(true);
        }
    };
    checkApiKey();
  }, []);

  // Read prompt from URL params on initial load
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const getNumericParam = (name: string, defaultValue: number) => {
        const value = params.get(name);
        return value ? parseInt(value, 10) : defaultValue;
    };

    if (params.has('prompt')) {
        setPrompt(params.get('prompt') || '');
        setNegativePrompt(params.get('negativePrompt') || '');
        setMetaToken(params.get('metaToken') || '');
        setArtisticStyle(params.get('artisticStyle') || '');
        setArtist(params.get('artist') || '');
        setDepressionSituation(params.get('depressionSituation') || '');
        setCinematicStyle(params.get('cinematicStyle') || '');
        setVideoGameStyle(params.get('videoGameStyle') || '');
        setClothingStyle(params.get('clothingStyle') || '');
        setShotType(params.get('shotType') || '');
        setShadowStyle(params.get('shadowStyle') || '');
        setExtremeShadow(params.get('extremeShadow') || '');
        setColorStyle(params.get('colorStyle') || '');
        setGender(params.get('gender') || '');
        setHeight(params.get('height') || '');
        setAge(params.get('age') || '');
        setMuscleMass(params.get('muscleMass') || '');
        setBodyFat(params.get('bodyFat') || '');
        setSpecialFeatures(params.get('specialFeatures') || '');
        setBust(getNumericParam('bust', 50));
        setWaist(getNumericParam('waist', 50));
        setHips(getNumericParam('hips', 50));
        setButtocks(getNumericParam('buttocks', 50));
        setThighs(getNumericParam('thighs', 50));
        setUpperArms(getNumericParam('upperArms', 50));
        setShoulders(getNumericParam('shoulders', 50));
        
        // Bring UI into view
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []); // Run only once on mount

  const handleFileSelect = async (file: File | null, imageSlot: 1 | 2) => {
    if (file && file.type.startsWith('image/')) {
      try {
        setError(null);
        if (imageSlot === 1) {
            setSuggestions([]); 
            setSuggestionError(null);
        }
        const data = await fileToData(file);
        if (imageSlot === 1) {
          setImage1(data);
        } else {
          setImage2(data);
        }
      } catch (err) {
        setError('Fehler beim Lesen der Datei.');
        console.error(err);
      }
    }
  };

  const handleFileChange1 = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files?.[0] ?? null, 1);
    e.target.value = ''; // Reset file input to allow re-selection of the same file
  };

  const handleFileChange2 = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files?.[0] ?? null, 2);
    e.target.value = ''; // Reset file input to allow re-selection of the same file
  };
  
  const handleDrop1 = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver1(false);
    handleFileSelect(e.dataTransfer.files?.[0] ?? null, 1);
  };
  
  const handleDragOver1 = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver1(true);
  };
  
  const handleDragLeave1 = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver1(false);
  };

  const handleDrop2 = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver2(false);
    handleFileSelect(e.dataTransfer.files?.[0] ?? null, 2);
  };
  
  const handleDragOver2 = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver2(true);
  };
  
  const handleDragLeave2 = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver2(false);
  };
  
  const handleRemoveImage1 = () => {
    setImage1(null);
    setSuggestions([]);
    setSuggestionError(null);
  };
  
  const handleRemoveImage2 = () => {
    setImage2(null);
  };

  const handleSelectKey = async () => {
    if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
        await window.aistudio.openSelectKey();
        // Assume success to avoid race conditions.
        setIsApiKeyReady(true);
    }
  };

  const handleGenerate = React.useCallback(async () => {
    if (!prompt.trim() && !image1 && !image2) {
      setError(
        'Bitte geben Sie eine Aufforderung ein oder laden Sie ein Bild hoch.'
      );
      return;
    }
    
    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 700);

    setIsLoading(true);
    setError(null);
    setSuggestions([]);
    setSuggestionError(null);
    try {
      const inputImages: FileData[] = [];
      if (image1) inputImages.push(image1);
      if (image2) inputImages.push(image2);

      const newBase64Image = await editImageWithPrompt({
        inputImages,
        prompt,
        negativePrompt,
        metaToken,
        artisticStyle,
        artist,
        depressionSituation,
        cinematicStyle,
        videoGameStyle,
        clothingStyle,
        shotType,
        shadowStyle,
        extremeShadow,
        colorStyle,
        gender,
        height,
        age,
        muscleMass,
        bodyFat,
        specialFeatures,
        bust,
        waist,
        hips,
        buttocks,
        thighs,
        upperArms,
        shoulders,
      });

      const newItem: GeneratedImage = {
        id: new Date().toISOString(),
        prompt,
        base64Image: newBase64Image,
        createdAt: new Date(),
        negativePrompt,
        metaToken,
        artisticStyle,
        artist,
        depressionSituation,
        cinematicStyle,
        videoGameStyle,
        clothingStyle,
        shotType,
        shadowStyle,
        extremeShadow,
        colorStyle,
        gender,
        height,
        age,
        muscleMass,
        bodyFat,
        specialFeatures,
        bust,
        waist,
        hips,
        buttocks,
        thighs,
        upperArms,
        shoulders,
      };
      
      // Save to DB
      await saveImageToDB(newItem);
      setGalleryItems((prev) => [newItem, ...prev]);

    } catch (e: any) {
      if (e.message && (e.message.includes('PERMISSION_DENIED') || e.message.includes('API key not valid'))) {
          setError('Berechtigungsfehler. Bitte überprüfen Sie Ihren API-Schlüssel und wählen Sie ihn erneut aus.');
          setIsApiKeyReady(false);
      } else {
        setError(e.message || 'Ein unbekannter Fehler ist aufgetreten.');
      }
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [
    prompt,
    negativePrompt,
    image1,
    image2,
    metaToken,
    artisticStyle,
    artist,
    depressionSituation,
    cinematicStyle,
    videoGameStyle,
    clothingStyle,
    shotType,
    shadowStyle,
    extremeShadow,
    colorStyle,
    gender,
    height,
    age,
    muscleMass,
    bodyFat,
    specialFeatures,
    bust,
    waist,
    hips,
    buttocks,
    thighs,
    upperArms,
    shoulders,
  ]);

  const handleEditComplete = React.useCallback(async (newImage: GeneratedImage) => {
    try {
        await saveImageToDB(newImage);
        setGalleryItems((prev) => [newImage, ...prev]);
        setEditingImage(null);
    } catch (e) {
        setError("Fehler beim Speichern des bearbeiteten Bildes.");
    }
  }, []);
  
  const handleRandomize = React.useCallback(() => {
    const getRandomItem = <T extends { name: string }>(arr: T[]): string => {
      if (arr.length === 0) return '';
      const randomIndex = Math.floor(Math.random() * arr.length);
      return arr[randomIndex].name;
    };
    
    setMetaToken(getRandomItem(metaTokens));
    setArtisticStyle(getRandomItem(artisticStyles));
    // Randomly set artist or clear it
    setArtist(Math.random() > 0.7 ? getRandomItem(artists) : '');
    
    // Randomly decide whether to set a cinematic or video game style
    if (Math.random() > 0.5) {
        const cinematicOptions = referenceStyles.filter(g => g.genre !== "Videospiele").flatMap(g => g.options);
        setCinematicStyle(getRandomItem(cinematicOptions));
        setVideoGameStyle('');
    } else {
        const videoGameOptions = referenceStyles.find(g => g.genre === "Videospiele")?.options ?? [];
        setVideoGameStyle(getRandomItem(videoGameOptions));
        setCinematicStyle('');
    }

    setClothingStyle(getRandomItem(clothingStyles));
    setShotType(getRandomItem(shotTypes));
    setShadowStyle(getRandomItem(shadowStyles));
    setExtremeShadow(getRandomItem(extremeShadows));
    setColorStyle(getRandomItem(colorStyles));

    const negativePrompts = [
      'schlechte Hände, Text, Wasserzeichen',
      'unscharf, verrauscht, niedrige Qualität',
      'deformiert, entstellt, unkenntlich',
      'hässlich, langweilig, uninteressant',
      'mehrere Gliedmaßen, fehlende Gliedmaßen',
    ];
    setNegativePrompt(negativePrompts[Math.floor(Math.random() * negativePrompts.length)]);
    
    setBust(Math.floor(Math.random() * 81) + 10); // 10-90
    setWaist(Math.floor(Math.random() * 81) + 10);
    setHips(Math.floor(Math.random() * 81) + 10);
    setButtocks(Math.floor(Math.random() * 81) + 10);
    setThighs(Math.floor(Math.random() * 81) + 10);
    setUpperArms(Math.floor(Math.random() * 81) + 10);
    setShoulders(Math.floor(Math.random() * 81) + 10);

  }, []);

  const handleRandomizePrompt = async () => {
    setIsGeneratingRandomPrompt(true);
    setError(null);
    try {
        const randomIdea = await getRandomPromptIdea();
        setPrompt(randomIdea);
    } catch (e: any) {
        setError(e.message || 'Zufällige Idee konnte nicht generiert werden.');
    } finally {
        setIsGeneratingRandomPrompt(false);
    }
  };
  
  const handleGetSuggestions = React.useCallback(async () => {
    if (!image1) return;
    setIsSuggesting(true);
    setSuggestionError(null);
    setSuggestions([]);
    try {
      const newSuggestions = await getEditSuggestions(image1, prompt);
      setSuggestions(newSuggestions);
    } catch (e: any) {
      setSuggestionError(e.message || "Vorschläge konnten nicht geladen werden.");
    } finally {
      setIsSuggesting(false);
    }
  }, [image1, prompt]);
  
  const handleDeleteItem = async (id: string) => {
    try {
        await deleteImageFromDB(id);
        setGalleryItems(prev => prev.filter(item => item.id !== id));
    } catch (e) {
        console.error(e);
        setError("Fehler beim Löschen des Bildes.");
    }
  };
  
  // Feature to restore settings from an existing image (Remix)
  const handleReuseSettings = (item: GeneratedImage) => {
      setPrompt(item.prompt || '');
      setNegativePrompt(item.negativePrompt || '');
      setMetaToken(item.metaToken || '');
      setArtisticStyle(item.artisticStyle || '');
      setArtist(item.artist || '');
      setDepressionSituation(item.depressionSituation || '');
      setCinematicStyle(item.cinematicStyle || '');
      setVideoGameStyle(item.videoGameStyle || '');
      setClothingStyle(item.clothingStyle || '');
      setShotType(item.shotType || '');
      setShadowStyle(item.shadowStyle || '');
      setExtremeShadow(item.extremeShadow || '');
      setColorStyle(item.colorStyle || '');
      setGender(item.gender || '');
      setHeight(item.height || '');
      setAge(item.age || '');
      setMuscleMass(item.muscleMass || '');
      setBodyFat(item.bodyFat || '');
      setSpecialFeatures(item.specialFeatures || '');
      setBust(item.bust ?? 50);
      setWaist(item.waist ?? 50);
      setHips(item.hips ?? 50);
      setButtocks(item.buttocks ?? 50);
      setThighs(item.thighs ?? 50);
      setUpperArms(item.upperArms ?? 50);
      setShoulders(item.shoulders ?? 50);
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
     setPrompt('');
     setNegativePrompt('');
     setMetaToken('');
     setArtisticStyle('');
     setArtist('');
     setDepressionSituation('');
     setCinematicStyle('');
     setVideoGameStyle('');
     setClothingStyle('');
     setShotType('');
     setShadowStyle('');
     setExtremeShadow('');
     setColorStyle('');
     setImage1(null);
     setImage2(null);
     setGender('');
     setHeight('');
     setAge('');
     setMuscleMass('');
     setBodyFat('');
     setSpecialFeatures('');
     setBust(50);
     setWaist(50);
     setHips(50);
     setButtocks(50);
     setThighs(50);
     setUpperArms(50);
     setShoulders(50);
     setError(null);
     setSuggestions([]);
     setSuggestionError(null);
  };
  
  const isGenerateDisabled = isLoading || (!prompt.trim() && !image1 && !image2) || !isApiKeyReady || isGeneratingRandomPrompt;

  const finalPromptText = React.useMemo(() => {
    return constructFinalPrompt({
        prompt, negativePrompt, metaToken, artisticStyle, artist, depressionSituation, cinematicStyle, videoGameStyle, clothingStyle, shotType, shadowStyle, extremeShadow, colorStyle, gender, height, age, muscleMass, bodyFat, specialFeatures, bust, waist, hips, buttocks, thighs, upperArms, shoulders
    });
  }, [prompt, negativePrompt, metaToken, artisticStyle, artist, depressionSituation, cinematicStyle, videoGameStyle, clothingStyle, shotType, shadowStyle, extremeShadow, colorStyle, gender, height, age, muscleMass, bodyFat, specialFeatures, bust, waist, hips, buttocks, thighs, upperArms, shoulders]);

  return (
    <div className="min-h-screen flex flex-col">
      <AnimatedBackground />
      <header className="bg-black/30 backdrop-blur-md shadow-lg sticky top-0 z-40 border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
             <h1 className="text-2xl font-bold tracking-tight text-white">
               Topfis <span className="text-amber-300 font-extrabold tracking-wider">DELUX</span> Bildgenerator
             </h1>
             <div className="flex items-center gap-4">
                 <label htmlFor="expert-toggle" className="flex items-center cursor-pointer">
                    <span className="mr-2 text-sm font-medium text-gray-300">Expertenmodus</span>
                    <div className="relative">
                        <input type="checkbox" id="expert-toggle" className="sr-only" checked={isExpertMode} onChange={() => setIsExpertMode(!isExpertMode)} />
                        <div className="block bg-gray-600 w-10 h-6 rounded-full"></div>
                        <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${isExpertMode ? 'transform translate-x-full bg-amber-400' : ''}`}></div>
                    </div>
                </label>
             </div>
          </div>
        </div>
      </header>
      
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-black/30 backdrop-blur-md border border-white/10 p-5 rounded-lg shadow-lg relative">
              {isLoading && <LoadingOverlay messages={generationMessages} />}
              
              <div className="space-y-4">
                {/* Prompt Input */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="prompt" className="block text-lg font-semibold text-white">
                      Ihre Bildidee
                    </label>
                    <button 
                      onClick={handleRandomizePrompt} 
                      disabled={isLoading || isGeneratingRandomPrompt}
                      className="flex items-center gap-1.5 text-sm text-amber-300 hover:text-amber-200 disabled:opacity-50 transition-colors"
                      title="Zufällige Idee generieren"
                    >
                      {isGeneratingRandomPrompt ? <SpinnerIcon className="w-4 h-4" /> : <DiceIcon className="w-4 h-4" />}
                      <span>Zufallsidee</span>
                    </button>
                  </div>
                  <textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="z.B. Ein Astronaut, der auf einem Elefanten reitet, im Stil eines Ölgemäldes"
                    className="w-full p-2 bg-gray-800/50 border border-gray-600 rounded-md focus:ring-amber-500 focus:border-amber-500 resize-y min-h-[120px] text-base"
                    rows={5}
                    disabled={isLoading || isGeneratingRandomPrompt}
                  />
                </div>

                <Accordion title="KI-Prompt-Assistent">
                    <PromptBuilder
                        currentPrompt={prompt}
                        onSuggestionSelect={(suggestionText) => {
                            setPrompt(prev => (prev.trim() ? prev.trim() + ', ' : '') + suggestionText);
                        }}
                        disabled={isLoading}
                    />
                </Accordion>

                {isExpertMode && (
                  <div>
                    <label htmlFor="negative-prompt" className="block text-sm font-medium text-gray-300 mb-1">
                      Negative Aufforderung (was vermieden werden soll)
                    </label>
                    <input
                      id="negative-prompt"
                      type="text"
                      value={negativePrompt}
                      onChange={(e) => setNegativePrompt(e.target.value)}
                      placeholder="z.B. schlechte Hände, Text, unscharf"
                      className="w-full p-2 bg-gray-800/50 border border-gray-600 rounded-md focus:ring-amber-500 focus:border-amber-500"
                      disabled={isLoading}
                    />
                  </div>
                )}
                
                {/* Image Upload 1 */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Eingabebild 1 (optional)
                  </label>
                  {image1 ? (
                    <div className="relative group">
                      <img
                        src={`data:${image1.mimeType};base64,${image1.base64}`}
                        alt="Vorschau"
                        className="w-full h-auto rounded-md object-cover"
                      />
                      <button
                        onClick={handleRemoveImage1}
                        className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Bild entfernen"
                      >
                        <XIcon className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onDrop={handleDrop1}
                      onDragOver={handleDragOver1}
                      onDragLeave={handleDragLeave1}
                      className={`relative flex justify-center items-center w-full h-32 px-4 py-6 border-2 border-dashed rounded-md transition-colors ${
                        isDraggingOver1 ? 'border-amber-400 bg-amber-900/20' : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="text-center">
                        <UploadIcon className="mx-auto h-8 w-8 text-gray-400" />
                        <p className="mt-1 text-sm text-gray-400">
                           Datei hierher ziehen oder{' '}
                          <label htmlFor="file-upload-1" className="font-medium text-amber-300 hover:text-amber-200 cursor-pointer">
                            hochladen
                          </label>
                        </p>
                      </div>
                      <input id="file-upload-1" name="file-upload-1" type="file" className="sr-only" onChange={handleFileChange1} accept="image/*" />
                    </div>
                  )}
                </div>

                {/* Image Upload 2 */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Eingabebild 2 (optional)
                  </label>
                  {image2 ? (
                    <div className="relative group">
                      <img
                        src={`data:${image2.mimeType};base64,${image2.base64}`}
                        alt="Vorschau"
                        className="w-full h-auto rounded-md object-cover"
                      />
                      <button
                        onClick={handleRemoveImage2}
                        className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Bild entfernen"
                      >
                        <XIcon className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onDrop={handleDrop2}
                      onDragOver={handleDragOver2}
                      onDragLeave={handleDragLeave2}
                      className={`relative flex justify-center items-center w-full h-32 px-4 py-6 border-2 border-dashed rounded-md transition-colors ${
                        isDraggingOver2 ? 'border-amber-400 bg-amber-900/20' : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="text-center">
                        <UploadIcon className="mx-auto h-8 w-8 text-gray-400" />
                        <p className="mt-1 text-sm text-gray-400">
                           Datei hierher ziehen oder{' '}
                          <label htmlFor="file-upload-2" className="font-medium text-amber-300 hover:text-amber-200 cursor-pointer">
                            hochladen
                          </label>
                        </p>
                      </div>
                      <input id="file-upload-2" name="file-upload-2" type="file" className="sr-only" onChange={handleFileChange2} accept="image/*" />
                    </div>
                  )}
                </div>

                {/* Suggestions Section */}
                {image1 && (
                    <div>
                        <button
                            onClick={handleGetSuggestions}
                            disabled={isSuggesting}
                            className="w-full flex justify-center items-center gap-2 px-3 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 rounded-md disabled:opacity-50"
                        >
                            {isSuggesting ? <SpinnerIcon className="w-4 h-4" /> : <LightbulbIcon className="w-4 h-4" />}
                            <span>Vorschläge generieren</span>
                        </button>
                        {isSuggesting && <SuggestionSkeleton />}
                        {suggestionError && <p className="text-red-400 text-xs mt-2">{suggestionError}</p>}
                        {suggestions.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                                {suggestions.map(s => (
                                    <button
                                        key={s.title}
                                        onClick={() => setPrompt(s.prompt)}
                                        title={s.prompt}
                                        className="px-3 py-1 bg-amber-600/20 text-amber-200 hover:bg-amber-600/40 rounded-full text-sm transition-colors"
                                    >
                                        {s.title}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}
                
                 {/* Accordions for styles */}
                <div className="bg-black/20 rounded-lg border border-white/10 px-4">
                  <Accordion title="Szenarien (Depression)">
                     <Dropdown label="" value={depressionSituation} onChange={setDepressionSituation} options={depressionSituations} disabled={isLoading} placeholder="Szenario auswählen" />
                  </Accordion>
                  <Accordion title="Stil-Token">
                      <MetaTokenSelector selectedToken={metaToken} onSelectToken={setMetaToken} />
                  </Accordion>
                  <Accordion title="Künstler">
                     <Dropdown label="" value={artist} onChange={setArtist} options={artists} disabled={isLoading} placeholder="Künstler auswählen" />
                  </Accordion>
                  <Accordion title="Videospiel-Stil">
                      <Dropdown label="" value={videoGameStyle} onChange={setVideoGameStyle} options={referenceStyles.filter(g => g.genre === 'Videospiele')} disabled={isLoading || !!cinematicStyle} placeholder="Spiel auswählen"/>
                  </Accordion>
                  <Accordion title="Kinofilm-Stil">
                      <Dropdown label="" value={cinematicStyle} onChange={setCinematicStyle} options={referenceStyles.filter(g => g.genre !== 'Videospiele')} disabled={isLoading || !!videoGameStyle} placeholder="Film auswählen"/>
                  </Accordion>
                  <Accordion title="Künstlerischer Stil">
                     <Dropdown label="" value={artisticStyle} onChange={setArtisticStyle} options={artisticStyles} disabled={isLoading} />
                  </Accordion>
                  {isExpertMode && (
                    <>
                     <Accordion title="Kamera & Komposition">
                         <div className="space-y-4">
                            <Dropdown label="Kameraeinstellung" value={shotType} onChange={setShotType} options={shotTypes} disabled={isLoading} />
                         </div>
                     </Accordion>
                     <Accordion title="Kleidung">
                        <Dropdown label="Kleidungsstil" value={clothingStyle} onChange={setClothingStyle} options={clothingStyles} disabled={isLoading} />
                     </Accordion>
                     <Accordion title="Licht & Schatten">
                         <div className="space-y-4">
                            <Dropdown label="Schattenstruktur" value={shadowStyle} onChange={setShadowStyle} options={shadowStyles} disabled={isLoading || !!extremeShadow} />
                            <Dropdown label="Extremes Schattenmuster" value={extremeShadow} onChange={setExtremeShadow} options={extremeShadows} disabled={isLoading} placeholder="Muster auswählen"/>
                            <Dropdown label="Farbstil" value={colorStyle} onChange={setColorStyle} options={colorStyles} disabled={isLoading} />
                         </div>
                     </Accordion>
                     <Accordion title="Körperform">
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <Dropdown label="Geschlecht/Statur" value={gender} onChange={setGender} options={[ {name: 'Weiblich', description:''}, {name: 'Männlich', description:''}, {name: 'Androgyn', description:''} ]} disabled={isLoading}/>
                                <Dropdown label="Alter" value={age} onChange={setAge} options={[ {name: 'Kind', description:''}, {name: 'Teenager', description:''}, {name: 'Junger Erwachsener', description:''}, {name: 'Erwachsener', description:''}, {name: 'Senior', description:''} ]} disabled={isLoading}/>
                                <Dropdown label="Größe" value={height} onChange={setHeight} options={[ {name: 'Sehr klein', description:''}, {name: 'Klein', description:''}, {name: 'Durchschnittlich', description:''}, {name: 'Groß', description:''}, {name: 'Sehr groß', description:''} ]} disabled={isLoading}/>
                            </div>
                             <BodyShapeEditor
                                bust={bust} setBust={setBust}
                                waist={waist} setWaist={setWaist}
                                hips={hips} setHips={setHips}
                                buttocks={buttocks} setButtocks={setButtocks}
                                thighs={thighs} setThighs={setThighs}
                                upperArms={upperArms} setUpperArms={setUpperArms}
                                shoulders={shoulders} setShoulders={setShoulders}
                             />
                            <div className="grid grid-cols-2 gap-4">
                                <Dropdown label="Muskelmasse" value={muscleMass} onChange={setMuscleMass} options={bodyOptions.muscleMasses} disabled={isLoading}/>
                                <Dropdown label="Körperfettanteil" value={bodyFat} onChange={setBodyFat} options={bodyOptions.bodyFats} disabled={isLoading}/>
                            </div>
                            <input
                               type="text"
                               value={specialFeatures}
                               onChange={(e) => setSpecialFeatures(e.target.value)}
                               placeholder="Besondere Merkmale (z.B. Tattoos, Narben)"
                               className="w-full p-2 bg-gray-800/50 border border-gray-600 rounded-md focus:ring-amber-500 focus:border-amber-500"
                               disabled={isLoading}
                             />
                        </div>
                     </Accordion>
                    </>
                  )}
                </div>
                
                <Accordion title="Finaler Prompt (Vorschau)">
                    <FinalPromptPreview promptText={finalPromptText} />
                </Accordion>


                {/* Action Buttons */}
                <div className="flex flex-col space-y-3 pt-4">
                   {!isApiKeyReady && (
                     <div className="bg-yellow-900/50 border border-yellow-700 text-yellow-200 text-sm rounded-lg p-3 text-center">
                       Klicken Sie auf "API-Schlüssel auswählen", um mit der Generierung von Bildern zu beginnen.
                       <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline ml-1">Weitere Informationen zur Abrechnung</a>.
                     </div>
                   )}

                   <button
                    onClick={isApiKeyReady ? handleGenerate : handleSelectKey}
                    disabled={isApiKeyReady && isGenerateDisabled}
                    className="relative overflow-hidden w-full flex justify-center items-center gap-2 px-4 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-md disabled:bg-amber-900/50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isFlashing && <span className="golden-flash"></span>}
                    {isApiKeyReady ? (
                      <>
                        {isLoading ? <SpinnerIcon className="w-5 h-5" /> : <SparklesIcon className="w-5 h-5" />}
                        <span>Generieren</span>
                      </>
                    ) : (
                      <span>API-Schlüssel auswählen</span>
                    )}
                  </button>
                  {error && <p className="text-red-400 text-sm break-words">{error}</p>}
                  
                   <div className="flex gap-2">
                     <button
                        onClick={handleRandomize}
                        disabled={isLoading}
                        title="Zufällige Parameter"
                        className="w-full flex justify-center items-center gap-2 px-3 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 rounded-md disabled:opacity-50"
                     >
                       <RefreshIcon className="w-4 h-4"/>
                       <span>Zufall</span>
                     </button>
                     <button
                        onClick={handleReset}
                        disabled={isLoading}
                        title="Alle Eingaben zurücksetzen"
                        className="w-full flex justify-center items-center gap-2 px-3 py-1.5 text-sm bg-red-800/60 hover:bg-red-800/90 rounded-md disabled:opacity-50"
                     >
                        <XIcon className="w-4 h-4"/>
                       <span>Zurücksetzen</span>
                     </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
          {/* Gallery Section */}
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-semibold mb-4 text-white">Ihre Galerie</h2>
            <Gallery 
              items={galleryItems} 
              isLoading={isGalleryLoading || isLoading}
              onEditItem={setEditingImage}
              onDeleteItem={handleDeleteItem}
              onViewItem={setFullscreenImage}
              onReuseSettings={handleReuseSettings}
            />
          </div>
        </div>
      </main>

      {/* Modals */}
      {editingImage && (
        <ImageEditor 
          image={editingImage} 
          onClose={() => setEditingImage(null)} 
          onEditComplete={handleEditComplete}
        />
      )}
      {fullscreenImage && (
        <FullscreenViewer
          image={fullscreenImage}
          onClose={() => setFullscreenImage(null)}
        />
      )}
    </div>
  );
};

export default App;