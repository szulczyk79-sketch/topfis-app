import React, { useState } from 'react';
import CopyIcon from './icons/CopyIcon';

interface FinalPromptPreviewProps {
  promptText: string;
}

const FinalPromptPreview: React.FC<FinalPromptPreviewProps> = ({ promptText }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-black/20 p-3 rounded-lg border border-white/10">
      <textarea
        readOnly
        value={promptText}
        className="w-full h-40 p-2 bg-gray-800/50 border border-gray-600 rounded-md text-sm text-gray-300 font-mono resize-none focus:outline-none focus:ring-1 focus:ring-amber-500"
        placeholder="Der finale Prompt, der an die KI gesendet wird, erscheint hier..."
      />
      <button
        onClick={handleCopy}
        title={copied ? 'Kopiert!' : 'Prompt kopieren'}
        className="absolute top-5 right-5 p-1.5 bg-gray-700/80 hover:bg-gray-600/90 rounded-md text-white transition-all"
      >
        <CopyIcon className="w-5 h-5" />
      </button>
      {copied && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-3 py-1 bg-green-600 text-white text-xs rounded-full animate-fade-in">
          Kopiert!
        </div>
      )}
    </div>
  );
};

export default FinalPromptPreview;