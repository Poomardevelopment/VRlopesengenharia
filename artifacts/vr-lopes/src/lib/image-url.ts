type ProjectImageOptions = {
  width: number;
  quality?: number;
};

/** Use public originals: image transformations are not enabled on this project. */
export function optimizeProjectImage(src: string, _options: ProjectImageOptions): string {
  return src;
}
