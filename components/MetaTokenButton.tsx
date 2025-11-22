
import React from 'react';
import type { MetaToken } from '../data/metaTokens';

interface MetaTokenButtonProps {
  token: MetaToken;
  isSelected: boolean;
  onSelect: () => void;
}

const renderTokenPreview = (tokenName: string): React.ReactNode => {
    const svgProps = {
        width: "100%",
        height: "100%",
        viewBox: "0 0 56 56",
        preserveAspectRatio: "xMidYMid slice"
    };

    switch (tokenName) {
        case 'Aquarell':
            return (
                <svg {...svgProps}>
                    <defs>
                        <filter id="watercolorBlur">
                            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
                            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="contrast"/>
                            <feComposite in="SourceGraphic" in2="contrast" operator="atop"/>
                        </filter>
                    </defs>
                    <rect width="56" height="56" fill="#f0eade" />
                    <circle cx="20" cy="22" r="15" fill="#5b92e5" opacity="0.7" filter="url(#watercolorBlur)" />
                    <circle cx="36" cy="34" r="12" fill="#e55b5b" opacity="0.7" filter="url(#watercolorBlur)" />
                    <circle cx="28" cy="28" r="10" fill="#f2e37e" opacity="0.7" filter="url(#watercolorBlur)" />
                </svg>
            );
        case 'Pixel-Art':
            return (
                <svg {...svgProps} shapeRendering="crispEdges">
                    <rect width="56" height="56" fill="#1a202c" />
                    <rect x="14" y="14" width="7" height="7" fill="#4299e1" />
                    <rect x="21" y="14" width="7" height="7" fill="#9f7aea" />
                    <rect x="28" y="14" width="7" height="7" fill="#4299e1" />
                    <rect x="35" y="14" width="7" height="7" fill="#4299e1" />
                    <rect x="14" y="21" width="7" height="7" fill="#9f7aea" />
                    <rect x="21" y="21" width="7" height="7" fill="#f56565" />
                    <rect x="28" y="21" width="7" height="7" fill="#f56565" />
                    <rect x="35" y="21" width="7" height="7" fill="#9f7aea" />
                    <rect x="14" y="28" width="7" height="7" fill="#48bb78" />
                    <rect x="21" y="28" width="7" height="7" fill="#9f7aea" />
                    <rect x="28" y="28" width="7" height="7" fill="#9f7aea" />
                    <rect x="35" y="28" width="7" height="7" fill="#48bb78" />
                    <rect x="21" y="35" width="14" height="7" fill="#f6e05e" />
                </svg>
            );
        case 'Cyberpunk':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#0c0c2c" />
                    <line x1="0" y1="32" x2="56" y2="24" stroke="#ff00ff" strokeWidth="2" />
                    <line x1="0" y1="40" x2="56" y2="36" stroke="#00ffff" strokeWidth="1.5" />
                    <rect x="10" y="20" width="15" height="25" fill="none" stroke="#ff00ff" strokeWidth="2" rx="2" />
                    <rect x="32" y="15" width="12" height="15" fill="#00ffff" opacity="0.4" />
                </svg>
            );
        case 'Linolschnitt':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#f7fafc" />
                    <path d="M10 46 Q 28 5, 46 46" stroke="#1a202c" strokeWidth="6" fill="none" />
                    <path d="M15 46 Q 28 15, 41 46" stroke="#1a202c" strokeWidth="4" fill="none" />
                    <circle cx="28" cy="20" r="4" fill="#1a202c" />
                </svg>
            );
        case 'Minimalistisch':
            return(
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#e2e8f0" />
                    <circle cx="20" cy="28" r="8" fill="#4a5568" />
                    <rect x="32" y="27" width="16" height="2" fill="#4a5568" />
                </svg>
            );
        case 'Fotorealistisch':
             return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#111827"/>
                    <circle cx="28" cy="28" r="22" fill="#374151" />
                    <circle cx="28" cy="28" r="19" fill="#1F2937" />
                    <path d="M28,12 L35.8,16.5 L40.3,24.2 L40.3,31.8 L35.8,39.5 L28,44 L20.2,39.5 L15.7,31.8 L15.7,24.2 L20.2,16.5 Z" fill="#4B5563"/>
                    <circle cx="28" cy="28" r="6" fill="#111827" />
                    <path d="M28,22 C31.31,22 34,24.69 34,28 C34,29.5 33.4,30.8 32.5,31.8 L28,28 Z" fill="#818CF8" opacity="0.5" />
                </svg>
             );
        case 'Surrealismus':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#87CEEB" />
                    <path d="M10 40 H 46 V 50 H 10 Z" fill="#D2B48C" stroke="#8B4513" strokeWidth="1" />
                    <path d="M28 8 A 20 20 0 0 0 28 48 C 32 48 35 44 42 42 C 48 40 46 32 46 32 A 20 20 0 0 0 28 8 Z" fill="#F5F5DC" stroke="#2F4F4F" strokeWidth="1"/>
                    <path d="M42 42 C 40 48, 32 52, 28 48" fill="none" stroke="#F5F5DC" strokeWidth="4" />
                    <circle cx="28" cy="28" r="1.5" fill="#2F4F4F" />
                    <line x1="28" y1="28" x2="28" y2="15" stroke="#2F4F4F" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="28" y1="28" x2="40" y2="28" stroke="#2F4F4F" strokeWidth="1" strokeLinecap="round" />
                    <text x="26" y="14" fontSize="5" fontFamily="serif">12</text>
                    <text x="42" y="30" fontSize="5" fontFamily="serif">3</text>
                    <text x="26" y="46" fontSize="5" fontFamily="serif">6</text>
                </svg>
            );
        case 'Steampunk':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#6B4F3D" />
                    <defs>
                        <g id="gear-teeth">
                            <path d="M-2,-21 H 2 L 4 -19 H -4 Z" />
                        </g>
                    </defs>
                    <g transform="translate(20 32)" fill="#D4AF37">
                        <circle r="18" />
                        <use href="#gear-teeth" transform="rotate(0)" />
                        <use href="#gear-teeth" transform="rotate(30)" />
                        <use href="#gear-teeth" transform="rotate(60)" />
                        <use href="#gear-teeth" transform="rotate(90)" />
                        <use href="#gear-teeth" transform="rotate(120)" />
                        <use href="#gear-teeth" transform="rotate(150)" />
                        <use href="#gear-teeth" transform="rotate(180)" />
                        <use href="#gear-teeth" transform="rotate(210)" />
                        <use href="#gear-teeth" transform="rotate(240)" />
                        <use href="#gear-teeth" transform="rotate(270)" />
                        <use href="#gear-teeth" transform="rotate(300)" />
                        <use href="#gear-teeth" transform="rotate(330)" />
                    </g>
                    <circle cx="20" cy="32" r="8" fill="#6B4F3D" />
                    <g transform="translate(42 16)" fill="#C0C0C0">
                        <circle r="11" />
                        <use href="#gear-teeth" transform="scale(0.7) rotate(15)" />
                        <use href="#gear-teeth" transform="scale(0.7) rotate(60)" />
                        <use href="#gear-teeth" transform="scale(0.7) rotate(105)" />
                        <use href="#gear-teeth" transform="scale(0.7) rotate(150)" />
                        <use href="#gear-teeth" transform="scale(0.7) rotate(195)" />
                        <use href="#gear-teeth" transform="scale(0.7) rotate(240)" />
                        <use href="#gear-teeth" transform="scale(0.7) rotate(285)" />
                        <use href="#gear-teeth" transform="scale(0.7) rotate(330)" />
                    </g>
                    <circle cx="42" cy="16" r="4" fill="#6B4F3D" />
                </svg>
            );
        case 'Film Noir':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#111" />
                    <path d="M35 56 V 25 L 56 0" fill="rgba(200,200,200,0.15)" />
                    <path d="M22 56 V 30 C 22 25 25 25 25 30 V 56 Z" fill="#000" />
                    <path d="M22 30 C 20 22 25 20 28 22 C 31 20 36 22 34 30 Z" fill="#000" />
                </svg>
            );
        case 'Anime-Stil':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#FFE5E5" />
                    <path d="M8 28 Q 28 12, 48 28 Q 28 44, 8 28 Z" fill="white" stroke="black" strokeWidth="1.5" />
                    <circle cx="28" cy="28" r="11" fill="#3B82F6" />
                    <path d="M28 17 A 11 11 0 0 0 28 39" fill="black" opacity="0.3" />
                    <circle cx="28" cy="28" r="5" fill="black" />
                    <circle cx="23" cy="23" r="4.5" fill="white" opacity="0.9" />
                    <circle cx="31" cy="33" r="2" fill="white" opacity="0.7" />
                </svg>
            );
        case 'Ölgemälde':
            return (
                <svg {...svgProps}>
                    <defs>
                        <filter id="oilPaintFilter">
                            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves="3" result="turbulence"/>
                            <feDisplacementMap in2="turbulence" in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/>
                        </filter>
                    </defs>
                    <g filter="url(#oilPaintFilter)">
                        <rect width="56" height="56" fill="#003366" />
                        <path d="M0,56 C 20,40 40,40 56,56" fill="#663300" />
                        <circle cx="38" cy="18" r="8" fill="#FFD700" />
                    </g>
                </svg>
            );
        case '3D-Render':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#1E293B" />
                    <path d="M28 8 L48 22 L28 36 L8 22 Z" fill="#C4B5FD" />
                    <path d="M8 22 L28 36 V 50 L8 36 Z" fill="#7C3AED" />
                    <path d="M48 22 L28 36 V 50 L48 36 Z" fill="#5B21B6" />
                </svg>
            );
        case 'Pop-Art':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#FBBF24" />
                    <defs>
                        <pattern id="popArtDots" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
                            <circle cx="3" cy="3" r="1.5" fill="#EF4444" />
                        </pattern>
                    </defs>
                    <path d="M10,46 C 10,20 46,20 46,46 C 35,40 21,40 10,46 Z" fill="url(#popArtDots)" />
                    <path d="M10,46 C 10,20 46,20 46,46 C 35,40 21,40 10,46 Z" fill="none" stroke="#0EA5E9" strokeWidth="3" />
                </svg>
            );
        case 'Vintage-Foto':
            return (
                <svg {...svgProps}>
                    <defs>
                        <filter id="vintageSepia">
                            <feColorMatrix type="matrix"
                                values="0.393 0.769 0.189 0 0 0.349 0.686 0.168 0 0 0.272 0.534 0.131 0 0 0 0 0 1 0" />
                        </filter>
                        <filter id="vintageNoise">
                            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" result="noise" />
                            <feComposite operator="in" in2="SourceGraphic" result="noise_masked"/>
                            <feBlend in="SourceGraphic" in2="noise_masked" mode="lighten" opacity="0.1" />
                        </filter>
                    </defs>
                    <g filter="url(#vintageSepia) url(#vintageNoise)">
                        <rect width="56" height="56" fill="#fff" />
                        <path d="M28 15 L 45 45 L 11 45 Z" fill="#aaa" />
                        <circle cx="28" cy="12" r="5" fill="#ccc" />
                    </g>
                </svg>
            );
        case 'Ukiyo-e':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#F0EAD6" />
                    <path d="M-10 56 C 10 30, 20 30, 28 40 S 40 50, 66 35 V 56 Z" fill="#0077BE" stroke="#111" strokeWidth="1"/>
                    <path d="M-10 56 C 5 40, 15 40, 22 48 S 35 52, 60 44 L 66 56 Z" fill="#6495ED" opacity="0.8" stroke="#111" strokeWidth="0.5"/>
                    <circle cx="45" cy="15" r="7" fill="#E3350D" />
                </svg>
            );
        case 'Kubismus':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#D1C4E9" />
                    <path d="M10 10 L 40 15 L 25 45 Z" fill="#673AB7" opacity="0.8" stroke="#311B92" strokeWidth="1"/>
                    <path d="M20 12 L 46 20 L 45 40 Z" fill="#5E35B1" opacity="0.8" stroke="#311B92" strokeWidth="1"/>
                    <path d="M15 48 L 40 46 L 28 20 Z" fill="#7E57C2" opacity="0.8" stroke="#311B92" strokeWidth="1"/>
                </svg>
            );
        case 'Vaporwave':
            return (
                <svg {...svgProps}>
                    <defs>
                        <linearGradient id="vaporwaveSun" x1="0.5" x2="0.5" y2="1">
                            <stop offset="0" stopColor="#FFD700"/>
                            <stop offset="1" stopColor="#FF8C00"/>
                        </linearGradient>
                         <linearGradient id="vaporwaveBg" y2="1">
                            <stop offset="0" stopColor="#FF69B4"/>
                            <stop offset="1" stopColor="#00FFFF"/>
                        </linearGradient>
                    </defs>
                    <rect width="56" height="56" fill="url(#vaporwaveBg)" />
                    <circle cx="28" cy="28" r="12" fill="url(#vaporwaveSun)" />
                    <g stroke="#000" strokeWidth="1">
                        <line x1="18" x2="38" y1="23" y2="23"/>
                        <line x1="16" x2="40" y1="28" y2="28"/>
                        <line x1="18" x2="38" y1="33" y2="33"/>
                    </g>
                    <g stroke="#FFF" strokeWidth="1" strokeOpacity="0.8">
                        <line x1="0" y1="42" x2="56" y2="42" />
                        <line x1="0" y1="45" x2="56" y2="45" />
                        <line x1="0" y1="48" x2="56" y2="48" />
                        <line x1="0" y1="51" x2="56" y2="51" />
                        <line x1="28" y1="42" x2="0" y2="56" />
                        <line x1="28" y1="42" x2="56" y2="56" />
                    </g>
                </svg>
            );
        case 'Low Poly':
            return (
                <svg {...svgProps}>
                    <path d="M0 56 L 28 30 L 0 20 Z" fill="#60A5FA" />
                    <path d="M0 56 L 28 30 L 32 56 Z" fill="#3B82F6" />
                    <path d="M28 30 L 56 25 L 56 56 L 32 56 Z" fill="#2563EB" />
                    <path d="M0 20 L 28 30 L 56 25 L 28 8 Z" fill="#93C5FD" />
                </svg>
            );
        case 'Glitch-Art':
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#111" />
                    <g>
                        <rect x="10" y="10" width="36" height="36" fill="#F0F" />
                        <rect x="12" y="14" width="36" height="36" fill="#0FF" style={{ mixBlendMode: 'screen' }} />
                    </g>
                    <rect x="0" y="25" width="56" height="4" fill="#111" />
                    <rect x="0" y="35" width="56" height="2" fill="white" />
                </svg>
            );
        case 'Comic-Buch':
            return (
                <svg {...svgProps}>
                    <defs>
                        <pattern id="comicDots" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="1" fill="rgba(0,0,0,0.2)" />
                        </pattern>
                    </defs>
                    <rect width="56" height="56" fill="#FDE047" />
                    <path d="M5 5 H 51 V 51 H 5 Z" fill="none" stroke="#1E293B" strokeWidth="4" />
                    <path d="M10 40 C 20 45, 30 45, 46 40 L 40 20 C 30 10, 20 10, 16 20 Z" fill="#3B82F6" stroke="#1E293B" strokeWidth="2" />
                    <rect width="56" height="56" fill="url(#comicDots)" />
                </svg>
            );
        case 'Bleistiftzeichnung':
            return (
                <svg {...svgProps}>
                    <defs>
                         <filter id="pencilTexture">
                            <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="3" stitchTiles="stitch" result="noise" />
                            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.5, 0 0 0 0 0.5, 0 0 0 0 0.5, 0 0 0 -0.2 0.5"/>
                            <feComposite operator="in" in2="SourceGraphic" result="textured"/>
                         </filter>
                    </defs>
                    <rect width="56" height="56" fill="#F3F4F6" />
                    <g stroke="#4B5563" strokeWidth="1" fill="none" filter="url(#pencilTexture)">
                        <path d="M15,40 C30,20 40,25 45,40" strokeDasharray="3 2"/>
                        <path d="M18,42 C30,25 38,30 42,42" opacity="0.7"/>
                        <path d="M10 10 L 46 10 L 46 46 L 10 46 Z" strokeOpacity="0.3" />
                        <path d="M10 10 L 46 46 M 46 10 L 10 46" strokeOpacity="0.5"/>
                    </g>
                </svg>
            );
        case 'Art Deco':
            return(
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#262626" />
                    <g stroke="#FBBF24" strokeWidth="2" fill="none">
                        <path d="M28 0 V 56" />
                        <path d="M10 5 L 28 20 L 46 5" />
                        <path d="M10 51 L 28 36 L 46 51" />
                        <circle cx="28" cy="28" r="10" />
                        <circle cx="28" cy="28" r="12" />
                    </g>
                </svg>
            );
        case 'Impressionismus':
            return (
                 <svg {...svgProps}>
                    <defs>
                        <filter id="impressionist">
                            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur"/>
                            <feTurbulence type="fractalNoise" baseFrequency="0.1" numOctaves="2" result="noise"/>
                            <feDisplacementMap in="blur" in2="noise" scale="8" />
                        </filter>
                    </defs>
                    <g filter="url(#impressionist)">
                        <rect width="56" height="56" fill="#A1C3D1" />
                        <rect x="0" y="35" width="56" height="21" fill="#B39EB5" />
                        <circle cx="40" cy="15" r="5" fill="#F1E3A9" />
                    </g>
                </svg>
            );
        case 'Fantasy-Epos':
             return (
                 <svg {...svgProps}>
                    <defs>
                        <linearGradient id="fantasySky" y2="1">
                            <stop offset="0" stopColor="#4A00E0"/>
                            <stop offset="1" stopColor="#8E2DE2"/>
                        </linearGradient>
                    </defs>
                    <rect width="56" height="56" fill="url(#fantasySky)" />
                    <path d="M10 56 V 30 L 15 25 L 20 30 V 56 Z" fill="#1E293B"/>
                    <path d="M25 56 V 25 L 31 20 L 37 25 V 56 Z" fill="#1E293B"/>
                    <path d="M42 56 V 35 L 46 32 L 50 35 V 56 Z" fill="#1E293B"/>
                    <circle cx="45" cy="12" r="5" fill="#F3F4F6"/>
                    <circle cx="15" cy="18" r="3" fill="#F3F4F6" opacity="0.8"/>
                </svg>
            );
        default:
            return (
                <svg {...svgProps}>
                    <rect width="56" height="56" fill="#2d3748" />
                    <defs>
                        <linearGradient id="defaultGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#facc15" />
                            <stop offset="100%" stopColor="#f59e0b" />
                        </linearGradient>
                    </defs>
                    <circle cx="28" cy="28" r="18" fill="none" stroke="url(#defaultGrad)" strokeWidth="3" />
                    <path d="M18 28 Q 28 18, 38 28" fill="none" stroke="url(#defaultGrad)" strokeWidth="2" strokeDasharray="4" />
                     <path d="M18 28 Q 28 38, 38 28" fill="none" stroke="url(#defaultGrad)" strokeWidth="2" strokeDasharray="4" />
                </svg>
            );
    }
};

const MetaTokenButton: React.FC<MetaTokenButtonProps> = ({ token, isSelected, onSelect }) => {
  return (
    <button
      type="button"
      title={token.description}
      onClick={onSelect}
      className={`
        w-full flex items-center gap-4 p-2 rounded-md text-left
        transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-amber-500
        ${isSelected ? 'bg-amber-600/30' : 'hover:bg-gray-700/50'}
      `}
    >
      <div className="w-14 h-14 rounded-md overflow-hidden flex-shrink-0 bg-gray-700 flex items-center justify-center">
        {renderTokenPreview(token.name)}
      </div>
      <div className="flex-grow">
        <p className="font-semibold text-white">{token.name}</p>
        <p className="text-sm text-gray-400 line-clamp-2">{token.description}</p>
      </div>
    </button>
  );
};

export default MetaTokenButton;
