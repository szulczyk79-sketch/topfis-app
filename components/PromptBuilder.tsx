import React, { useState, useCallback } from 'react';
import type { PromptSuggestion } from '../types';
import { getPromptSuggestions } from '../services/geminiService';
import SuggestionChip from './SuggestionChip';
import PromptBuilderSkeleton from './PromptBuilderSkeleton';
import RefreshIcon from './icons/RefreshIcon';
import SparklesIcon from './icons/SparklesIcon';

interface PromptBuilderProps {
  currentPrompt: string;
  onSuggestionSelect: (suggestion: string) => void;
  disabled: boolean;
}

const PromptBuilder: React.FC<PromptBuilderProps> = ({ currentPrompt, onSuggestionSelect, disabled }) => {
    const [suggestions, setSuggestions] = useState<PromptSuggestion[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // This function now accepts the prompt text to use for fetching.
    const handleFetchSuggestions = useCallback(async (promptToFetch: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await getPromptSuggestions(promptToFetch);
            setSuggestions(result);
        } catch (e: any) {
            setError(e.message || "Vorschläge konnten nicht geladen werden.");
            setSuggestions([]);
        } finally {
            setIsLoading(false);
        }
    }, []); // Removed dependency on currentPrompt

    // This new handler manages the logic for when a suggestion is selected.
    const handleSuggestionClick = (suggestionText: string) => {
        // First, call the parent's handler to update the main prompt state.
        onSuggestionSelect(suggestionText);
        
        // Then, construct the *new* prompt that will result from the update.
        const newPrompt = (currentPrompt.trim() ? currentPrompt.trim() + ', ' : '') + suggestionText;

        // Finally, trigger a fetch for new suggestions based on this new prompt.
        handleFetchSuggestions(newPrompt);
    };

    const hasContent = suggestions.length > 0 || isLoading || error;

    return (
        <div className="flex flex-col gap-4 bg-black/20 p-4 rounded-lg border border-white/10">
            <div className="flex gap-2">
                 <button
                    onClick={() => handleFetchSuggestions(currentPrompt)} // Pass the current prompt when the button is clicked.
                    disabled={disabled || isLoading}
                    className="w-full flex justify-center items-center gap-2 px-3 py-2 text-sm bg-amber-600 hover:bg-amber-700 rounded-md disabled:opacity-50 disabled:bg-amber-900/50 transition-colors"
                >
                    {isLoading ? <RefreshIcon className="w-4 h-4 animate-spin" /> : <SparklesIcon className="w-4 h-4" />}
                    <span>{currentPrompt.trim() ? 'Prompt erweitern' : 'Ideen generieren'}</span>
                </button>
                {suggestions.length > 0 && !isLoading && (
                     <button
                        onClick={() => handleFetchSuggestions(currentPrompt)} // Also pass current prompt here
                        disabled={disabled || isLoading}
                        title="Neue Vorschläge"
                        className="flex-shrink-0 flex justify-center items-center p-2 text-sm bg-gray-700 hover:bg-gray-600 rounded-md disabled:opacity-50"
                     >
                       <RefreshIcon className="w-4 h-4"/>
                     </button>
                )}
            </div>

            {isLoading && <PromptBuilderSkeleton />}
            {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
            
            {!isLoading && suggestions.length > 0 && (
                <div className="space-y-2">
                    {suggestions.map((s, i) => (
                        <SuggestionChip 
                            key={`${s.suggestion}-${i}`} 
                            suggestion={s} 
                            onClick={() => handleSuggestionClick(s.suggestion)} // Use the new handler
                        />
                    ))}
                </div>
            )}
            
            {!hasContent && (
                 <div className="text-center text-sm text-gray-400 py-2">
                    <p>Brauchen Sie Inspiration?</p>
                    <p>Lassen Sie die KI Ihnen helfen, Ihren Prompt zu starten oder zu verfeinern.</p>
                </div>
            )}
        </div>
    );
};

export default PromptBuilder;
