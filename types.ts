
export type ToolId =
  | 'pdf-to-word'
  | 'word-to-pdf'
  | 'pdf-merger'
  | 'pdf-splitter'
  | 'pdf-compressor'
  | 'image-to-text'
  | 'text-summarizer'
  | 'word-counter'
  | 'plagiarism-checker'
  | 'file-converter'
  | 'text-to-speech'
  | 'speech-to-text'
  | 'qr-generator-scanner'
  | 'image-resizer';

export interface Tool {
  id: ToolId;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: 'PDF' | 'Text' | 'Image' | 'File' | 'Audio' | 'Utility';
}
