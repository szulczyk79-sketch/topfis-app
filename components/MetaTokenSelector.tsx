import React from 'react';
import { metaTokens } from '../data/metaTokens';
import MetaTokenButton from './MetaTokenButton';

interface MetaTokenSelectorProps {
  selectedToken: string;
  onSelectToken: (tokenName: string) => void;
}

const MetaTokenSelector: React.FC<MetaTokenSelectorProps> = ({ selectedToken, onSelectToken }) => {
  return (
    <div className="flex flex-col space-y-1 max-h-72 overflow-y-auto p-1 bg-black/20 rounded-lg border border-white/10">
      {metaTokens.map((token) => (
        <MetaTokenButton
          key={token.id}
          token={token}
          isSelected={selectedToken === token.name}
          onSelect={() => onSelectToken(token.name === selectedToken ? '' : token.name)}
        />
      ))}
    </div>
  );
};

export default MetaTokenSelector;
