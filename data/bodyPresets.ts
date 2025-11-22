export interface BodyPreset {
  name: string;
  label: string;
  values: {
    bust: number;
    waist: number;
    hips: number;
    buttocks: number;
    thighs: number;
    upperArms: number;
    shoulders: number;
  };
}

export const bodyPresets: BodyPreset[] = [
  {
    name: "hourglass",
    label: "Sanduhr",
    values: { bust: 75, waist: 35, hips: 75, buttocks: 65, thighs: 60, upperArms: 50, shoulders: 50 }
  },
  {
    name: "pear",
    label: "Birne (Dreieck)",
    values: { bust: 40, waist: 45, hips: 85, buttocks: 80, thighs: 80, upperArms: 40, shoulders: 35 }
  },
  {
    name: "inverted_triangle",
    label: "V-Form (Athlet)",
    values: { bust: 65, waist: 45, hips: 40, buttocks: 40, thighs: 50, upperArms: 70, shoulders: 85 }
  },
  {
    name: "rectangle",
    label: "Rechteck (H-Form)",
    values: { bust: 50, waist: 50, hips: 50, buttocks: 50, thighs: 50, upperArms: 50, shoulders: 50 }
  },
  {
    name: "apple",
    label: "Apfel (O-Form)",
    values: { bust: 70, waist: 80, hips: 60, buttocks: 50, thighs: 45, upperArms: 60, shoulders: 60 }
  },
  {
    name: "curvy",
    label: "Curvy / Plus Size",
    values: { bust: 85, waist: 70, hips: 90, buttocks: 90, thighs: 85, upperArms: 75, shoulders: 60 }
  },
  {
    name: "slim",
    label: "Sehr schlank",
    values: { bust: 20, waist: 30, hips: 25, buttocks: 20, thighs: 20, upperArms: 20, shoulders: 40 }
  }
];