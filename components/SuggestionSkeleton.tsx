import React from 'react';

const SuggestionSkeleton: React.FC = () => {
    const widths = ['w-24', 'w-20', 'w-28', 'w-24'];
    return (
        <div className="flex flex-wrap gap-2 mb-3 animate-fade-in">
            {widths.map((width, index) => (
                <div key={index} className="px-3 py-1 bg-gray-700/60 rounded-full animate-pulse">
                    <div className={`h-5 ${width} bg-gray-600/70 rounded-md`}></div>
                </div>
            ))}
        </div>
    );
};

export default SuggestionSkeleton;