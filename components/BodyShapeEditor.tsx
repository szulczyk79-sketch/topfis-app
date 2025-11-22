import React from 'react';
import { bodyPresets, type BodyPreset } from '../data/bodyPresets';

interface BodyShapeEditorProps {
  bust: number;
  setBust: (value: number) => void;
  waist: number;
  setWaist: (value: number) => void;
  hips: number;
  setHips: (value: number) => void;
  buttocks: number;
  setButtocks: (value: number) => void;
  thighs: number;
  setThighs: (value: number) => void;
  upperArms: number;
  setUpperArms: (value: number) => void;
  shoulders: number;
  setShoulders: (value: number) => void;
}

const Slider: React.FC<{ label: string; value: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ label, value, onChange }) => (
    <div className="flex flex-col">
        <div className="flex justify-between items-center text-xs mb-1">
            <label className="text-gray-300 font-medium">{label}</label>
            <span className="text-gray-400 font-mono w-8 text-center">{value}</span>
        </div>
        <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={onChange}
            className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
        />
    </div>
);


const BodyShapeEditor: React.FC<BodyShapeEditorProps> = ({ 
    bust, setBust, 
    waist, setWaist, 
    hips, setHips, 
    buttocks, setButtocks, 
    thighs, setThighs, 
    upperArms, setUpperArms,
    shoulders, setShoulders
}) => {
    // Mapping slider value (0-100) to a width multiplier. 50 is baseline (1.0).
    const mapVal = (val: number, factor: number) => 1.0 + ((val - 50) / 50) * factor;

    // SVG viewbox center
    const cx = 50;
    
    const p = {
        neck: cx - 4,
        shoulder: cx - (14 * mapVal(shoulders, 0.4)), // Dynamic shoulders
        armpit: 28,
        bust: cx - (12 * mapVal(bust, 0.5)),
        waist: cx - (10 * mapVal(waist, 0.6)),
        waistY: 45,
        hip: cx - (15 * mapVal(hips, 0.4)),
        hipY: 58,
        crotch: cx - (3 * mapVal(thighs, 0.2)),
        crotchY: 70,
        thigh: cx - (12 * mapVal(thighs, 0.5)),
        thighY: 75,
        knee: cx - (8 * mapVal(thighs, 0.3)),
        kneeY: 85,
        ankle: cx - 5,
        ankleY: 98,
        armShoulder: cx - (16 * mapVal(shoulders, 0.35)), // Arms move with shoulders
        armpitOuter: cx - (18 * mapVal(shoulders, 0.3)),
        armpitOuterY: 32,
        upperArm: cx - (18 * mapVal(upperArms, 0.5) * mapVal(shoulders, 0.1)), // Slightly affected by shoulders
        elbowY: 48,
        wrist: cx - (14 * mapVal(upperArms, 0.3)),
        wristY: 65,
    };
    
    const buttocksFactor = (buttocks - 50) * -0.15;
    
    // Create a path for one side, then mirror it
    const leftSidePath = `
        M ${p.neck},18 L ${p.shoulder},20
        C ${p.shoulder - 2},24 ${p.bust - 2},26 ${p.bust},${p.armpit + 2}
        C ${p.bust},35 ${p.waist},${p.waistY - 5} ${p.waist},${p.waistY}
        C ${p.waist},${p.waistY + 5} ${p.hip - 4 + buttocksFactor},${p.hipY - 5} ${p.hip},${p.hipY}
        C ${p.hip},${p.hipY + 10} ${p.thigh},${p.thighY - 5} ${p.thigh},${p.thighY}
        L ${p.knee},${p.kneeY} L ${p.ankle},${p.ankleY}
        L ${cx - 2},${p.ankleY + 2} L ${p.crotch},${p.crotchY} Z
    `;
    const leftArmPath = `
        M ${p.armShoulder},21 L ${p.armpitOuter},${p.armpitOuterY}
        L ${p.upperArm},${p.elbowY} L ${p.wrist},${p.wristY}
        L ${p.wrist - 2},${p.wristY + 5} L ${p.upperArm - 2},${p.elbowY}
        L ${p.armpitOuter - 1},${p.armpitOuterY + 2} Z
    `;
    const head = `M ${cx - 4},18 C ${cx - 8},10 ${cx + 8},10 ${cx + 4},18 Z`;

    // Manual mirroring for robustness
    const rightSidePath = `
        M ${cx * 2 - p.neck},18 L ${cx * 2 - p.shoulder},20
        C ${cx * 2 - (p.shoulder - 2)},24 ${cx * 2 - (p.bust - 2)},26 ${cx * 2 - p.bust},${p.armpit + 2}
        C ${cx * 2 - p.bust},35 ${cx * 2 - p.waist},${p.waistY - 5} ${cx * 2 - p.waist},${p.waistY}
        C ${cx * 2 - p.waist},${p.waistY + 5} ${cx * 2 - (p.hip - 4 + buttocksFactor)},${p.hipY - 5} ${cx * 2 - p.hip},${p.hipY}
        C ${cx * 2 - p.hip},${p.hipY + 10} ${cx * 2 - p.thigh},${p.thighY - 5} ${cx * 2 - p.thigh},${p.thighY}
        L ${cx * 2 - p.knee},${p.kneeY} L ${cx * 2 - p.ankle},${p.ankleY}
        L ${cx + 2},${p.ankleY + 2} L ${cx * 2 - p.crotch},${p.crotchY} Z
    `;
     const rightArmPath = `
        M ${cx * 2 - p.armShoulder},21 L ${cx * 2 - p.armpitOuter},${p.armpitOuterY}
        L ${cx * 2 - p.upperArm},${p.elbowY} L ${cx * 2 - p.wrist},${p.wristY}
        L ${cx * 2 - (p.wrist - 2)},${p.wristY + 5} L ${cx * 2 - (p.upperArm - 2)},${p.elbowY}
        L ${cx * 2 - (p.armpitOuter - 1)},${p.armpitOuterY + 2} Z
    `;

    const applyPreset = (preset: BodyPreset) => {
        setBust(preset.values.bust);
        setWaist(preset.values.waist);
        setHips(preset.values.hips);
        setButtocks(preset.values.buttocks);
        setThighs(preset.values.thighs);
        setUpperArms(preset.values.upperArms);
        setShoulders(preset.values.shoulders);
    };

  return (
    <div className="space-y-4">
        <div className="flex flex-wrap gap-2 mb-2">
            {bodyPresets.map(preset => (
                <button
                    key={preset.name}
                    onClick={() => applyPreset(preset)}
                    className="px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-gray-200 transition-colors"
                    title={`Preset: ${preset.label} anwenden`}
                >
                    {preset.label}
                </button>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="flex justify-center items-center bg-black/20 p-4 rounded-lg aspect-[4/5] border border-white/5">
                <svg viewBox="0 0 100 105" className="w-full h-full drop-shadow-lg">
                    <defs>
                        <linearGradient id="silhouetteGradient" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#fde047" />
                            <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                    </defs>
                    <g fill="url(#silhouetteGradient)" stroke="#fef3c7" strokeWidth="0.5" >
                        <path d={head} />
                        <path d={leftSidePath} />
                        <path d={leftArmPath} />
                        <path d={rightSidePath} />
                        <path d={rightArmPath} />
                    </g>
                </svg>
            </div>
            <div className="flex flex-col gap-3">
                <Slider label="Schulterbreite" value={shoulders} onChange={(e) => setShoulders(Number(e.target.value))} />
                <Slider label="Oberweite" value={bust} onChange={(e) => setBust(Number(e.target.value))} />
                <Slider label="Taille" value={waist} onChange={(e) => setWaist(Number(e.target.value))} />
                <Slider label="Hüfte" value={hips} onChange={(e) => setHips(Number(e.target.value))} />
                <Slider label="Po" value={buttocks} onChange={(e) => setButtocks(Number(e.target.value))} />
                <Slider label="Oberschenkel" value={thighs} onChange={(e) => setThighs(Number(e.target.value))} />
                <Slider label="Oberarme" value={upperArms} onChange={(e) => setUpperArms(Number(e.target.value))} />
            </div>
        </div>
    </div>
  );
};

export default BodyShapeEditor;