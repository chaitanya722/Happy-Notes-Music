const BUNNY_API_KEY = process.env.EXPO_PUBLIC_BUNNY_API_KEY || '489eda50-9b9e-4dbc-bc378cdcbbd0-9325-4992';
const BASE_URL = 'https://video.bunnycdn.com/library';
export async function getVideoMetadata(videoId: string, libraryId: string) {
  try {
    const response = await fetch(
      `https://video.bunnycdn.com/library/${libraryId}/videos/${videoId}`, {
        headers: {
          "Accept": "application/json",
          "AccessKey": BUNNY_API_KEY
        }
      }
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch video metadata');
    }
    
    const data = await response.json();
 
    
    return {
      title: data.title,
      description: data.description || '',
      duration: formatDuration(data.length),
      // other metadata you might want to use
    };
  } catch (error) {
    console.error('Error fetching video metadata:', error);
    return null;
  }
}

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export async function fetchVideoCollection(libraryId: string, page: number = 1, itemsPerPage: number = 20) {
    try {
      const response = await fetch(
        `https://video.bunnycdn.com/library/233760/videos?page=1&itemsPerPage=5&orderBy=date`, {
          headers: {
            "Accept": "application/json",
            "AccessKey": "489eda50-9b9e-4dbc-bc378cdcbbd0-9325-4992"
          }
        }
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch videos');
      }
      
      const data = await response.json();
      return {
        totalItems: data.totalItems,
        videos: data.items.map((video: any) => ({
          guid: video.guid,
          title: video.title,
          dateUploaded: new Date(video.dateUploaded).toLocaleDateString(),
          views: video.views,
          length: formatDuration(video.length),
          thumbnailUrl: `https://iframe.mediadelivery.net/library/${libraryId}/preview/${video.guid}`,
          status: video.status,
          description: video.description
        }))
      };
    } catch (error) {
      console.error('Error fetching videos:', error);
      throw error;
    }
  }
  
