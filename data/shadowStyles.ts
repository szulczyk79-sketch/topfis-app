export interface Option {
  name: string;
  description: string;
}

export const shadowStyles: Option[] = [
  { name: "Harte Schlagschatten", description: "Klare, dunkle Schatten, erzeugt durch direktes Licht." },
  { name: "Weiche, diffuse Schatten", description: "Sanfte Schatten mit unscharfen Kanten, wie an einem bewölkten Tag." },
  { name: "Keine Schatten", description: "Gleichmäßige, flache Ausleuchtung ohne sichtbare Schatten." },
  { name: "Lange Schatten", description: "Typisch für tiefstehende Sonne (Morgen/Abend)." },
  { name: "Rembrandt-Beleuchtung", description: "Dramatisches Porträtlicht mit einem Lichtdreieck auf der Wange." },
  { name: "Seitenlicht", description: "Licht kommt von der Seite, betont Texturen." },
  { name: "Gegenlicht (Silhouette)", description: "Lichtquelle hinter dem Motiv, erzeugt eine dunkle Silhouette." },
  { name: "High-Key-Beleuchtung", description: "Sehr helle Szene mit minimalen Schatten." },
  { name: "Low-Key-Beleuchtung", description: "Dunkle Szene mit starken Kontrasten und tiefen Schatten." },
  { name: "Unterlicht", description: "Licht von unten, erzeugt einen unheimlichen Effekt." },
  { name: "Oberlicht", description: "Licht von oben, wie die Mittagssonne." },
  { name: "Caustics", description: "Lichtmuster, die durch Wasser oder Glas gebrochen werden." },
  { name: "Gobo-Licht", description: "Licht, das durch eine Schablone fällt (z.B. Jalousien)." },
  { name: "Volumetrisches Licht", description: "Sichtbare Lichtstrahlen in Nebel oder Staub." },
  { name: "Umgebungslicht", description: "Allgemeines, nicht gerichtetes Licht, das die Szene füllt." },
  { name: "Neon-Beleuchtung", description: "Leuchtende, farbige Schatten von Neonröhren." },
  { name: "Kerzenlicht", description: "Warmes, flackerndes Licht mit weichen Schatten." },
  { name: "Mondlicht", description: "Kühles, schwaches Licht mit langen, weichen Schatten." },
  { name: "Film Noir Schatten", description: "Lange, harte Schatten in einer Schwarz-Weiß-Szene." },
  { name: "Doppelter Schatten", description: "Zwei sichtbare Schatten von zwei Lichtquellen." },
  { name: "Butterfly-Beleuchtung", description: "Porträtlicht, das einen schmetterlingsförmigen Schatten unter der Nase erzeugt." },
  { name: "Split-Beleuchtung", description: "Teilt das Gesicht in eine helle und eine dunkle Hälfte." },
  { name: "Loop-Beleuchtung", description: "Erzeugt einen kleinen Schatten von der Nase auf der Wange." },
  { name: "Geschecktes Licht", description: "Licht, das durch Blätter fällt und unregelmäßige Muster erzeugt." },
];