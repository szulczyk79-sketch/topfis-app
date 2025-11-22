export interface Option {
  name: string;
  description: string;
}

export const muscleMasses: Option[] = [
  { name: "Untrainiert", description: "Wenig bis keine sichtbare Muskeldefinition." },
  { name: "Leicht trainiert", description: "Leichte Muskeldefinition, schlank." },
  { name: "Athletisch", description: "Deutlich sichtbare Muskeln, sportliche Statur." },
  { name: "Muskulös", description: "Stark ausgeprägte Muskulatur." },
  { name: "Bodybuilder", description: "Extreme, wettkampfmäßige Muskelmasse." },
];

export const bodyFats: Option[] = [
  { name: "Sehr gering (Ripped)", description: "Extrem definiert, Adern sichtbar." },
  { name: "Gering (Definiert)", description: "Wenig Körperfett, Muskeln klar sichtbar." },
  { name: "Durchschnittlich", description: "Normaler Körperfettanteil, leichte Muskeldefinition." },
  { name: "Leicht erhöht", description: "Weichere Konturen, weniger Muskeldefinition." },
  { name: "Hoch", description: "Deutlich sichtbar fülliger, keine Muskeldefinition." },
];
