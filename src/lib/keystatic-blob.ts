import { put } from "@vercel/blob";

export async function uploadMediaToBlob(
  file: File,
  filename: string = file.name,
): Promise<string> {
  const blob = await put(`images/stories/${filename}`, file, {
    access: "public",
    addRandomSuffix: true,
  });
  return blob.url;
}
