export interface Option {
  name: string;
  description: string;
}

export const shotTypes: Option[] = [
  { name: "Weitwinkelaufnahme", description: "Zeigt das Motiv in seiner gesamten Umgebung." },
  { name: "Totale", description: "Zeigt den gesamten Körper einer Person." },
  { name: "Halbtotale", description: "Zeigt eine Person von den Knien aufwärts." },
  { name: "Amerikanische Einstellung", description: "Zeigt eine Person von der Hüfte aufwärts." },
  { name: "Naheinstellung", description: "Zeigt eine Person von der Brust aufwärts." },
  { name: "Großaufnahme", description: "Füllt den Bildschirm mit dem Gesicht des Motivs." },
  { name: "Detailaufnahme", description: "Fokussiert auf einen kleinen Teil des Motivs." },
  { name: "Froschperspektive", description: "Nimmt das Motiv von unten auf, lässt es größer wirken." },
  { name: "Vogelperspektive", description: "Nimmt das Motiv von oben auf, lässt es kleiner wirken." },
  { name: "Schulterblick (Over-the-Shoulder)", description: "Blickt über die Schulter einer Person auf das Motiv." },
  { name: "Point-of-View (POV)", description: "Zeigt die Szene aus der Sicht des Motivs." },
  { name: "Gekippte Aufnahme (Dutch Angle)", description: "Die Kamera ist seitlich geneigt, erzeugt Spannung." },
  { name: "Establishing Shot", description: "Eine sehr weite Aufnahme, die den Handlungsort vorstellt." },
  { name: "Zwei-Personen-Aufnahme", description: "Zwei Personen sind im Bild zu sehen." },
  { name: "Reaktionsschuss", description: "Zeigt die Reaktion einer Person auf ein Ereignis." },
  { name: "Porträtaufnahme", description: "Fokus auf das Gesicht, oft mit geringer Tiefenschärfe." },
  { name: "Landschaftsaufnahme", description: "Weite Aufnahme einer natürlichen Szenerie." },
  { name: "Makroaufnahme", description: "Extreme Nahaufnahme von sehr kleinen Objekten." },
  { name: "Drohnenaufnahme", description: "Luftaufnahme aus großer Höhe." },
  { name: "Action-Aufnahme", description: "Fängt schnelle Bewegungen ein, oft mit Bewegungsunschärfe." },
  { name: "Kopfschuss (Headshot)", description: "Porträt, das sich auf Kopf und Schultern konzentriert." },
  { name: "Teleaufnahme", description: "Aus der Ferne aufgenommen, komprimiert die Perspektive." },
  { name: "Fisheye-Aufnahme", description: "Extremes Weitwinkelobjektiv, das das Bild stark verzerrt." },
  { name: "Bokeh-Aufnahme", description: "Stark unscharfer Hintergrund, um das Motiv hervorzuheben." },
];