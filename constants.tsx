
import React from 'react';
import { Tool } from './types';

// SVG Icon Components
const FileTextIcon: React.FC<{ className?: string }> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const FileIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
    </svg>
);

const MergeIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 16 4-4-4-4"/><path d="M8 12h8"/><path d="M20 12H4"/>
    </svg>
);

const ScissorsIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>
        <line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/>
        <line x1="8.12" y1="8.12" x2="12" y2="12"/>
    </svg>
);

const CompressIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 14h6v6m-10-10v6h6m-12-2h4v-4m8-2V4h-4"/>
    </svg>
);

const ScanTextIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/>
        <path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>
        <path d="M7 12h10"/><path d="M12 7v10"/>
    </svg>
);

const PilcrowIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 4v16"/><path d="M17 4v16"/><path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13"/>
    </svg>
);

const SearchIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
);

const Volume2Icon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
    </svg>
);

const MicIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line>
    </svg>
);

const QrCodeIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/><path d="M14 14h7v7h-7z"/>
    </svg>
);

export const ICONS = {
    FileTextIcon, FileIcon, MergeIcon, ScissorsIcon, CompressIcon, ScanTextIcon, PilcrowIcon, SearchIcon, Volume2Icon, MicIcon, QrCodeIcon
};


export const TOOLS: Tool[] = [
  {
    id: 'text-summarizer',
    title: 'Text Summarizer',
    description: 'Generate concise summaries of long text using AI.',
    icon: PilcrowIcon,
    category: 'Text',
  },
  {
    id: 'image-to-text',
    title: 'Image to Text (OCR)',
    description: 'Extract text from images with high accuracy.',
    icon: ScanTextIcon,
    category: 'Image',
  },
   {
    id: 'text-to-speech',
    title: 'Text to Speech',
    description: 'Convert written text into natural-sounding speech.',
    icon: Volume2Icon,
    category: 'Audio',
  },
  {
    id: 'speech-to-text',
    title: 'Speech to Text',
    description: 'Transcribe spoken words into written text.',
    icon: MicIcon,
    category: 'Audio',
  },
  {
    id: 'plagiarism-checker',
    title: 'Plagiarism Checker',
    description: 'Compare two texts for similarity to detect potential plagiarism.',
    icon: SearchIcon,
    category: 'Text',
  },
  {
    id: 'word-counter',
    title: 'Word Counter',
    description: 'Count words, characters, sentences, and paragraphs in your text.',
    icon: FileTextIcon,
    category: 'Text',
  },
  {
    id: 'pdf-merger',
    title: 'PDF Merger',
    description: 'Combine multiple PDF files into a single document.',
    icon: MergeIcon,
    category: 'PDF',
  },
  {
    id: 'pdf-splitter',
    title: 'PDF Splitter',
    description: 'Extract pages from a PDF file or split it into multiple files.',
    icon: ScissorsIcon,
    category: 'PDF',
  },
   {
    id: 'pdf-compressor',
    title: 'PDF Compressor',
    description: 'Reduce the file size of your PDFs while maintaining quality.',
    icon: CompressIcon,
    category: 'PDF',
  },
  {
    id: 'pdf-to-word',
    title: 'PDF to Word',
    description: 'Convert PDF files to editable Word documents.',
    icon: FileIcon,
    category: 'PDF',
  },
  {
    id: 'word-to-pdf',
    title: 'Word to PDF',
    description: 'Convert Word documents to professional PDF files.',
    icon: FileIcon,
    category: 'PDF',
  },
  {
    id: 'file-converter',
    title: 'File Converter',
    description: 'Convert between various file formats like PDF, DOCX, TXT, etc.',
    icon: FileIcon,
    category: 'File',
  },
  {
    id: 'qr-generator-scanner',
    title: 'QR Code Tools',
    description: 'Generate and scan QR codes for URLs, text, and more.',
    icon: QrCodeIcon,
    category: 'Utility',
  },
  {
    id: 'image-resizer',
    title: 'Image Resizer',
    description: 'Resize and compress images to your desired dimensions.',
    icon: CompressIcon,
    category: 'Image',
  },
];
