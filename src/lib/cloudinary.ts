import crypto from "crypto";

const CLOUDINARY_BASE_URL = "https://res.cloudinary.com";

export function isCloudinaryUrl(url: string) {
  return url.startsWith(CLOUDINARY_BASE_URL);
}

// Extraemos el public_id de una URL de Cloudinary (incluyendo carpetas)
export function getCloudinaryPublicId(imageUrl: string): string | null {
  if (!isCloudinaryUrl(imageUrl)) return null;

  try {
    const { pathname } = new URL(imageUrl);
    const uploadMarker = "/upload/";
    const markerIndex = pathname.indexOf(uploadMarker);
    if (markerIndex === -1) return null;

    let pathAfterUpload = pathname.slice(markerIndex + uploadMarker.length);
    // Quitamos la versión (ej. v1798492619/)
    pathAfterUpload = pathAfterUpload.replace(/^v\d+\//, "");
    // Quitamos la extensión final (.jpg, .png, .webp...)
    const lastDot = pathAfterUpload.lastIndexOf(".");
    if (lastDot === -1) return pathAfterUpload;

    return pathAfterUpload.slice(0, lastDot);
  } catch {
    return null;
  }
}

// Subimos la imagen a Cloudinary usando un unsigned upload preset
export async function uploadImageToCloudinary(file: File): Promise<string> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Missing Cloudinary configuration");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    throw new Error("Failed to upload image to Cloudinary");
  }

  const data = (await response.json()) as { secure_url?: string };
  if (!data.secure_url) {
    throw new Error("Cloudinary did not return an image URL");
  }

  return data.secure_url;
}

// Borramos la imagen antigua de Cloudinary usando firma SHA-1 en servidor
export async function deleteImageFromCloudinary(imageUrl: string): Promise<void> {
  const publicId = getCloudinaryPublicId(imageUrl);
  if (!publicId) return;

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    console.warn(
      "Skipping Cloudinary image deletion: missing API_KEY or API_SECRET",
    );
    return;
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const stringToSign = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto
    .createHash("sha1")
    .update(stringToSign)
    .digest("hex");

  const body = new URLSearchParams({
    public_id: publicId,
    timestamp: String(timestamp),
    api_key: apiKey,
    signature,
  });

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
    {
      method: "POST",
      body,
    },
  );

  if (!response.ok) {
    console.error("Failed to delete old image from Cloudinary");
  }
}
