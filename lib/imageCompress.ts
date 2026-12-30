const MAX_WIDTH = 800;
const INITIAL_QUALITY = 0.75;
const MAX_BYTES = 500 * 1024;

function loadImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not decode image file."));
    img.src = dataUrl;
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(file);
  });
}

function estimateBytes(dataUrl: string): number {
  const base64 = dataUrl.split(",")[1] ?? dataUrl;
  return Math.ceil((base64.length * 3) / 4);
}

export async function compressDataUrl(sourceUrl: string): Promise<string> {
  const img = await loadImage(sourceUrl);
  const scale = img.width > MAX_WIDTH ? MAX_WIDTH / img.width : 1;
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas context unavailable for image compression.");
  }
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  let quality = INITIAL_QUALITY;
  let output = canvas.toDataURL("image/jpeg", quality);

  while (estimateBytes(output) > MAX_BYTES && quality > 0.4) {
    quality -= 0.1;
    output = canvas.toDataURL("image/jpeg", quality);
  }

  return output;
}

export async function compressImageFile(file: File): Promise<string> {
  const raw = await readFileAsDataUrl(file);
  return compressDataUrl(raw);
}
