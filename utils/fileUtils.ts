
import type { GeneratedImage } from '../types';

export interface FileData {
  base64: string;
  mimeType: string;
}

export const fileToData = (file: File): Promise<FileData> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const [header, base64] = result.split(',');
      if (!header || !base64) {
        return reject(new Error('Invalid file format'));
      }
      const mimeType = header.match(/:(.*?);/)?.[1] || file.type;
      resolve({ base64, mimeType });
    };
    reader.onerror = (error) => reject(error);
  });

export const enhanceImage = (base64Image: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Subtle enhancement: slightly increase contrast and saturation
        ctx.filter = 'contrast(1.05) saturate(1.05)';
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/png').split(',')[1]);
      } else {
        // Return original if canvas fails
        resolve(base64Image);
      }
    };
    img.onerror = () => {
        // Return original if image loading fails
        resolve(base64Image);
    };
    img.src = `data:image/png;base64,${base64Image}`;
  });
};

const mapValueToDescription = (value: number | undefined, thresholds: [number, string][]): string | null => {
    if (value === undefined || value === 50) return null;
    for (const [threshold, description] of thresholds) {
        if (value <= threshold) return description;
    }
    return thresholds[thresholds.length - 1][1];
};

export const generateHtmlBlob = (item: GeneratedImage): Blob => {
  const detailsHtml = `
    <ul>
      ${item.artist ? `<li><strong>Künstler:</strong> ${item.artist}</li>` : ''}
      ${item.depressionSituation ? `<li><strong>Szenario (Depression):</strong> ${item.depressionSituation}</li>` : ''}
      ${item.videoGameStyle ? `<li><strong>Videospiel-Stil:</strong> ${item.videoGameStyle}</li>` : ''}
      ${item.cinematicStyle ? `<li><strong>Kinofilm-Stil:</strong> ${item.cinematicStyle}</li>` : ''}
      ${item.metaToken ? `<li><strong>Stil-Token:</strong> ${item.metaToken}</li>` : ''}
      ${item.artisticStyle ? `<li><strong>Künstlerischer Stil:</strong> ${item.artisticStyle}</li>` : ''}
      ${item.shotType ? `<li><strong>Kameraeinstellung:</strong> ${item.shotType}</li>` : ''}
      ${item.clothingStyle ? `<li><strong>Kleidungsstil:</strong> ${item.clothingStyle}</li>` : ''}
      ${item.shadowStyle ? `<li><strong>Schattenstruktur:</strong> ${item.shadowStyle}</li>` : ''}
      ${item.extremeShadow ? `<li><strong>Extremes Schattenmuster:</strong> ${item.extremeShadow}</li>` : ''}
      ${item.colorStyle ? `<li><strong>Farbstil:</strong> ${item.colorStyle}</li>` : ''}
      ${item.gender ? `<li><strong>Geschlecht/Statur:</strong> ${item.gender}</li>` : ''}
      ${item.age ? `<li><strong>Alter:</strong> ${item.age}</li>` : ''}
      ${item.height ? `<li><strong>Größe:</strong> ${item.height}</li>` : ''}
      ${item.muscleMass ? `<li><strong>Muskelmasse:</strong> ${item.muscleMass}</li>` : ''}
      ${item.bodyFat ? `<li><strong>Körperfettanteil:</strong> ${item.bodyFat}</li>` : ''}
      ${mapValueToDescription(item.bust, [[25, 'Kleine Oberweite'], [75, 'Durchschnittliche Oberweite'], [100, 'Große Oberweite']]) ? `<li><strong>Oberweite:</strong> ${mapValueToDescription(item.bust, [[25, 'Kleine Oberweite'], [75, 'Durchschnittliche Oberweite'], [100, 'Große Oberweite']])} (${item.bust})</li>` : ''}
      ${mapValueToDescription(item.waist, [[25, 'Schmale Taille'], [75, 'Durchschnittliche Taille'], [100, 'Breite Taille']]) ? `<li><strong>Taille:</strong> ${mapValueToDescription(item.waist, [[25, 'Schmale Taille'], [75, 'Durchschnittliche Taille'], [100, 'Breite Taille']])} (${item.waist})</li>` : ''}
      ${mapValueToDescription(item.hips, [[25, 'Schmale Hüften'], [75, 'Durchschnittliche Hüften'], [100, 'Breite Hüften']]) ? `<li><strong>Hüfte:</strong> ${mapValueToDescription(item.hips, [[25, 'Schmale Hüften'], [75, 'Durchschnittliche Hüften'], [100, 'Breite Hüften']])} (${item.hips})</li>` : ''}
      ${mapValueToDescription(item.buttocks, [[25, 'Flacher Po'], [75, 'Durchschnittlicher Po'], [100, 'Ausgeprägter Po']]) ? `<li><strong>Po:</strong> ${mapValueToDescription(item.buttocks, [[25, 'Flacher Po'], [75, 'Durchschnittlicher Po'], [100, 'Ausgeprägter Po']])} (${item.buttocks})</li>` : ''}
      ${mapValueToDescription(item.thighs, [[25, 'Schmale Oberschenkel'], [75, 'Durchschnittliche Oberschenkel'], [100, 'Kräftige Oberschenkel']]) ? `<li><strong>Oberschenkel:</strong> ${mapValueToDescription(item.thighs, [[25, 'Schmale Oberschenkel'], [75, 'Durchschnittliche Oberschenkel'], [100, 'Kräftige Oberschenkel']])} (${item.thighs})</li>` : ''}
      ${mapValueToDescription(item.upperArms, [[25, 'Schmale Oberarme'], [75, 'Durchschnittliche Oberarme'], [100, 'Kräftige Oberarme']]) ? `<li><strong>Oberarme:</strong> ${mapValueToDescription(item.upperArms, [[25, 'Schmale Oberarme'], [75, 'Durchschnittliche Oberarme'], [100, 'Kräftige Oberarme']])} (${item.upperArms})</li>` : ''}
      ${mapValueToDescription(item.shoulders, [[25, 'Schmale Schultern'], [75, 'Durchschnittliche Schultern'], [100, 'Breite Schultern']]) ? `<li><strong>Schultern:</strong> ${mapValueToDescription(item.shoulders, [[25, 'Schmale Schultern'], [75, 'Durchschnittliche Schultern'], [100, 'Breite Schultern']])} (${item.shoulders})</li>` : ''}
      ${item.specialFeatures ? `<li><strong>Besondere Merkmale:</strong> ${item.specialFeatures}</li>` : ''}
      ${item.negativePrompt ? `<li><strong>Negative Aufforderung:</strong> ${item.negativePrompt}</li>` : ''}
    </ul>
  `;

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="de">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Bild-Dokumentation</title>
      <style>
        body { font-family: sans-serif; line-height: 1.6; padding: 20px; background-color: #f4f4f4; color: #333; }
        .container { max-width: 800px; margin: auto; background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        h1 { color: #333; }
        p { background: #eee; padding: 10px; border-radius: 4px; }
        img { max-width: 100%; height: auto; border-radius: 4px; margin-top: 20px; }
        ul { list-style-type: none; padding: 0; }
        li { margin-bottom: 5px; }
        strong { color: #555; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Bild-Dokumentation</h1>
        <h2>Aufforderung</h2>
        <p>${item.prompt}</p>
        <h2>Generierungsdetails</h2>
        ${detailsHtml}
        <h2>Generiertes Bild</h2>
        <img src="data:image/png;base64,${item.base64Image}" alt="${item.prompt}">
      </div>
    </body>
    </html>
  `;
  return new Blob([htmlContent], { type: 'text/html' });
};