export interface GenerationResult {
  imageUrl: string;
  timestamp: number;
}

export interface ImageUploadProps {
  onImageSelected: (file: File, previewUrl: string) => void;
  selectedPreviewUrl: string | null;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}