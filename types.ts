export enum DownloadFormat {
  MP4 = 'mp4',
  MP3 = 'mp3',
}

export enum DownloadState {
  IDLE = 'IDLE',
  FETCHING_INFO = 'FETCHING_INFO',
  READY = 'READY',
  CONVERTING = 'CONVERTING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface VideoMetadata {
  id: string;
  url: string;
  title: string;
  thumbnail: string;
  duration: string;
  author: string;
}

export interface QualityOption {
  label: string;
  size: string;
  type: DownloadFormat;
}