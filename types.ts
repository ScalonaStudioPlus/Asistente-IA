export interface UploadedFile {
  file: File;
  preview: string;
}

export interface Suggestion {
  item: string;
  reason: string;
}

export interface OutfitResponse {
  title: string;
  occasion: string;
  recommended_outfit: string[];
  recommended_filenames: string[];
  why_it_works: string;
  suggestions_title: string;
  suggestions: Suggestion[];
}

// Fix: Add StyleOptions interface to resolve import error in StyleSelector.tsx.
export interface StyleOptions {
  artStyle: string;
  colorPalette: string;
  background: string;
}
