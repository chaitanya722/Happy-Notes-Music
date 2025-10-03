export interface BunnyVideo {
    guid: string;
    title: string;
    dateUploaded: string;
    views: number;
    length: number;
    thumbnailUrl: string;
    status: string;
    description?: string;
  }
  
  export interface VideoCollection {
    totalItems: number;
    videos: BunnyVideo[];
    loading: boolean;
    error: string | null;
  }
  
  