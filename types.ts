
export interface VideoItem {
  title: string;
  duration: string;
  authors: string;
  thumbnail: string;
  videoId: string;
}

export interface PressItem {
  title: string;
  imageUrl: string;
  downloadUrl: string;
}

/**
 * Represents a software release version.
 */
export interface Release {
  name: string;
  version: string;
  status: 'stable' | 'beta' | 'draft' | 'archived';
  description: string;
  author: string;
  date: string;
  commits?: string[];
}

/**
 * Structured response from Gemini for release note generation.
 */
export interface GeminiResponse {
  summary: string;
  changelog: string[];
  suggestedName: string;
}
