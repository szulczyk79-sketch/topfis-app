import React from 'react';

const PromptBuilderSkeleton: React.FC = () => {
    const widths = ['w-5/6', 'w-3/4', 'w-4/6'];
    return (
        <div className="space-y-2 mt-4 animate-pulse">
            {widths.map((width, i) => (
                <div key={i} className="flex items-center gap-3 p-2 bg-gray-700/50 rounded-md h-[42px]">
                    <div className="w-5 h-5 rounded-full bg-gray-600/70"></div>
                    <div className={`h-4 ${width} bg-gray-600/70 rounded`}></div>
                </div>
            ))}
        </div>
    );
};

export default PromptBuilderSkeleton;
