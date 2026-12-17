export function projectThumbnail(image: string): string {
  const marker = "projects/";
  const index = image.lastIndexOf(marker);

  if (index === -1) return image;

  const prefix = image.slice(0, index + marker.length);
  const file = image.slice(index + marker.length);
  const name = file.replace(/\.[^.]+$/, "");

  return `${prefix}thumbs/${name}.jpg`;
}
