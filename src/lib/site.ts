export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://thehomelite.com";

export function absoluteUrl(path: string) {
  return path.startsWith("http") ? path : new URL(path, SITE_URL).toString();
}

export function whatsappUrl(phone: string, message: string) {
  const clean = phone.replace(/\D/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export function driveFileId(value: string) {
  const match = value.match(/(?:\/d\/|id=)([a-zA-Z0-9_-]{20,})/);
  return match?.[1] ?? null;
}

export function imageSource(value: string) {
  const id = driveFileId(value);
  return id ? `/api/media/${id}` : value;
}
