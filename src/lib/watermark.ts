export function getWatermarkWidth(width: number): number {
  const requestedWidth = Number(width) || 800;
  return requestedWidth <= 500 ? 400 : requestedWidth <= 1000 ? 800 : 1200;
}

export function watermarkUrl(src: string, width: number): string {
  const params = new URLSearchParams({
    src,
    w: String(getWatermarkWidth(width)),
  });
  return `/api/watermark?${params.toString()}`;
}
