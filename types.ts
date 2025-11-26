export interface ThumbnailAsset {
  id: string;
  url: string;
  isAiGenerated: boolean;
}

export interface GeneratedImageResponse {
  imageUrl: string | null;
  error?: string;
}
