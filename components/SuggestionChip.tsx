import React from 'react';
import type { PromptSuggestion } from '../types';
import PlusCircleIcon from './icons/PlusCircleIcon';
import SparklesIcon from './icons/SparklesIcon';
import ClipboardIcon from './icons/ClipboardIcon';
import FileTextIcon from './icons/FileTextIcon';


const typeInfo: { [key in PromptSuggestion['type']]: { styles: string; Icon: React.FC<React.SVGProps<SVGSVGElement>> } } = {
    detail: { 
        styles: 'border-cyan-500/50 hover:bg-cyan-500/20 text-cyan-200', 
        Icon: ClipboardIcon 
    },
    action: { 
        styles: 'border-lime-500/50 hover:bg-lime-500/20 text-lime-200', 
        Icon: SparklesIcon
    },
    setting: { 
        styles: 'border-amber-500/50 hover:bg-amber-500/20 text-amber-200',
        Icon: FileTextIcon
    },
    style: { 
        styles: 'border-fuchsia-500/50 hover:bg-fuchsia-500/20 text-fuchsia-200',
        Icon: SparklesIcon
    },
    surreal: { 
        styles: 'border-violet-500/50 hover:bg-violet-500/20 text-violet-200',
        Icon: SparklesIcon
    },
};

const SuggestionChip: React.FC<{ suggestion: PromptSuggestion; onClick: () => void; }> = ({ suggestion, onClick }) => {
    const { styles } = typeInfo[suggestion.type];

    return (
        <button
            onClick={onClick}
            title={suggestion.description}
            className={`w-full flex items-center gap-3 p-2 text-left border rounded-md transition-colors duration-200 ${styles}`}
        >
            <PlusCircleIcon className="w-5 h-5 flex-shrink-0" />
            <div className="flex-grow">
                <p className="text-sm text-gray-200">{suggestion.suggestion}</p>
                <p className="text-xs opacity-70">{suggestion.description}</p>
            </div>
        </button>
    );
};

export default SuggestionChip;
