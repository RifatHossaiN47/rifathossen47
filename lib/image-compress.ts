// Browser-side lossless-feel Canvas image compressor for zero-cost Firestore storage.
// Keeps compressed WebP/JPEG data URLs strictly within firestore.rules byte limits.

export interface CompressedImageResult {
  dataUrl: string;
  kb: number;
  width: number;
  height: number;
}

export async function compressImageToDataUrl(
  file: File,
  options: { maxWidth?: number; maxChars?: number } = {}
): Promise<CompressedImageResult> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file (JPG, PNG, WebP, or GIF).");
  }

  const maxWidth = options.maxWidth ?? 1200;
  const maxChars = options.maxChars ?? 170_000;

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode the selected image file."));
      el.src = objectUrl;
    });

    let scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas image processing unavailable in this browser.");
    }

    const mimeCandidates = ["image/webp", "image/jpeg"];
    const qualities = [0.84, 0.74, 0.62, 0.50, 0.38];

    let bestUrl = "";
    let finalWidth = Math.max(1, Math.round(img.naturalWidth * scale));
    let finalHeight = Math.max(1, Math.round(img.naturalHeight * scale));

    // Step quality first, then downscale up to 2 passes if needed to stay under Firestore cap
    for (let pass = 0; pass < 3; pass++) {
      finalWidth = Math.max(1, Math.round(img.naturalWidth * scale));
      finalHeight = Math.max(1, Math.round(img.naturalHeight * scale));
      canvas.width = finalWidth;
      canvas.height = finalHeight;
      ctx.clearRect(0, 0, finalWidth, finalHeight);
      ctx.drawImage(img, 0, 0, finalWidth, finalHeight);

      for (const mime of mimeCandidates) {
        for (const q of qualities) {
          const candidate = canvas.toDataURL(mime, q);
          bestUrl = candidate;
          if (candidate.length <= maxChars) {
            return {
              dataUrl: candidate,
              kb: Math.max(1, Math.round(candidate.length / 1024)),
              width: finalWidth,
              height: finalHeight,
            };
          }
        }
      }
      scale *= 0.75;
    }

    throw new Error(
      `Compressed image is ${Math.round(bestUrl.length / 1024)} KB, which exceeds the ${Math.round(maxChars / 1024)} KB limit. Try a smaller photo or crop first.`
    );
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
