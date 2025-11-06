import React, { useState, useEffect, useRef } from 'react';
import { Button, FileDropzone, ProgressBar } from '../components/components';
import * as geminiService from '../services/geminiService';
import { fileToBase64, downloadFile } from '../utils/fileUtils';
import { decodeBase64, decodeAudioData } from '../utils/audioUtils';
import { Tool } from '../types';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import mammoth from 'mammoth';
import * as pdfjsLib from 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/+esm';

// Required for pdf.js to work in browsers
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs`;

// Fix: Add type definitions for the Web Speech API (SpeechRecognition) to resolve TypeScript errors.
// These interfaces describe the shape of the browser's SpeechRecognition API, which is not included in TypeScript by default.
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

// --- Text Summarizer ---
export const TextSummarizer: React.FC = () => {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    if (!text.trim()) {
      setError('Please enter some text to summarize.');
      return;
    }
    setLoading(true);
    setError('');
    setSummary('');
    try {
      const result = await geminiService.summarizeText(text);
      setSummary(result);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your long text here..."
        className="w-full h-48 p-3 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary focus:outline-none"
        disabled={loading}
      />
      <div className="my-4">
        <Button onClick={handleSummarize} disabled={loading || !text.trim()}>
          {loading ? 'Summarizing...' : 'Summarize Text'}
        </Button>
      </div>
      {loading && <ProgressBar progress={50} />}
      {error && <p className="text-red-500 mt-4">{error}</p>}
      {summary && (
        <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
          <h3 className="font-bold mb-2">Summary:</h3>
          <p className="whitespace-pre-wrap">{summary}</p>
        </div>
      )}
    </div>
  );
};

// --- Image to Text (OCR) ---
export const ImageToTextOCR: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [extractedText, setExtractedText] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = (selectedFiles: File[]) => {
        const selectedFile = selectedFiles[0] || null;
        setFile(selectedFile);
        setExtractedText('');
        setError('');
    };

    const handleExtract = async () => {
        if (!file) {
            setError('Please upload an image file.');
            return;
        }
        setLoading(true);
        setError('');
        setExtractedText('');
        try {
            const base64Image = await fileToBase64(file);
            const result = await geminiService.extractTextFromImage(file.type, base64Image);
            setExtractedText(result);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <FileDropzone 
                onFilesChange={handleFileChange} 
                acceptedFormats="image/png, image/jpeg, image/webp"
                label="Upload an image"
            />
            <div className="my-4">
                <Button onClick={handleExtract} disabled={loading || !file}>
                    {loading ? 'Extracting Text...' : 'Extract Text'}
                </Button>
            </div>
            {loading && <ProgressBar progress={50} />}
            {error && <p className="text-red-500 mt-4">{error}</p>}
            {extractedText && (
                <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
                    <h3 className="font-bold mb-2">Extracted Text:</h3>
                    <p className="whitespace-pre-wrap">{extractedText}</p>
                </div>
            )}
        </div>
    );
};

// --- Plagiarism Checker ---
export const PlagiarismChecker: React.FC = () => {
    const [text1, setText1] = useState('');
    const [text2, setText2] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
  
    const handleCheck = async () => {
      if (!text1.trim() || !text2.trim()) {
        setError('Please enter both texts to compare.');
        return;
      }
      setLoading(true);
      setError('');
      setResult('');
      try {
        const analysis = await geminiService.checkPlagiarism(text1, text2);
        setResult(analysis);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    };
  
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium mb-1">Original Text</label>
          <textarea
            value={text1}
            onChange={(e) => setText1(e.target.value)}
            placeholder="Paste the original text here..."
            className="w-full h-48 p-3 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary focus:outline-none"
            disabled={loading}
          />
        </div>
        <div>
            <label className="block font-medium mb-1">Text to Compare</label>
            <textarea
                value={text2}
                onChange={(e) => setText2(e.target.value)}
                placeholder="Paste the text to check here..."
                className="w-full h-48 p-3 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary focus:outline-none"
                disabled={loading}
            />
        </div>
        <div className="md:col-span-2">
            <Button onClick={handleCheck} disabled={loading || !text1.trim() || !text2.trim()}>
            {loading ? 'Analyzing...' : 'Check for Plagiarism'}
            </Button>
        </div>
        {loading && <div className="md:col-span-2"><ProgressBar progress={50} /></div>}
        {error && <p className="md:col-span-2 text-red-500 mt-4">{error}</p>}
        {result && (
          <div className="md:col-span-2 mt-4 p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
            <h3 className="font-bold mb-2">Analysis Result:</h3>
            <div className="prose prose-sm dark:prose-invert" dangerouslySetInnerHTML={{ __html: result.replace(/\n/g, '<br />') }} />
          </div>
        )}
      </div>
    );
  };
  
// --- Word Counter ---
export const WordCounter: React.FC = () => {
    const [text, setText] = useState('');
    const [stats, setStats] = useState({ words: 0, characters: 0, sentences: 0, paragraphs: 0 });

    useEffect(() => {
        const words = text.match(/\b\w+\b/g)?.length || 0;
        const characters = text.length;
        const sentences = text.match(/[^.!?]+[.!?]+/g)?.length || 0;
        const paragraphs = text.split(/\n+/).filter(p => p.trim().length > 0).length || 0;
        setStats({ words, characters, sentences, paragraphs });
    }, [text]);

    return (
        <div>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Start typing or paste your text here..."
                className="w-full h-60 p-3 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary focus:outline-none"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-center">
                <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
                    <p className="text-2xl font-bold">{stats.words}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Words</p>
                </div>
                <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
                    <p className="text-2xl font-bold">{stats.characters}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Characters</p>
                </div>
                <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
                    <p className="text-2xl font-bold">{stats.sentences}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Sentences</p>
                </div>
                <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
                    <p className="text-2xl font-bold">{stats.paragraphs}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Paragraphs</p>
                </div>
            </div>
        </div>
    );
};

// --- Text To Speech ---
export const TextToSpeech: React.FC = () => {
    const [text, setText] = useState('Hello! I am an AI voice from Google. What would you like me to say?');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const audioContextRef = useRef<AudioContext | null>(null);

    useEffect(() => {
        // Initialize AudioContext on user interaction if not already present
        const initAudioContext = () => {
            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            }
        };
        document.addEventListener('click', initAudioContext, { once: true });
        return () => document.removeEventListener('click', initAudioContext);
    }, []);

    const handleSpeak = async () => {
        if (!text.trim()) {
            setError('Please enter some text.');
            return;
        }
        if (!audioContextRef.current) {
            setError('AudioContext not available. Please interact with the page first.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const base64Audio = await geminiService.generateSpeech(text);
            const audioData = decodeBase64(base64Audio);
            const audioBuffer = await decodeAudioData(audioData, audioContextRef.current, 24000, 1);
            
            const source = audioContextRef.current.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContextRef.current.destination);
            source.start();
        } catch(e) {
            setError((e as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter text to speak..."
                className="w-full h-40 p-3 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary focus:outline-none"
                disabled={loading}
            />
            <div className="my-4">
                <Button onClick={handleSpeak} disabled={loading || !text.trim()}>
                    {loading ? 'Generating...' : 'Speak Text'}
                </Button>
            </div>
            {loading && <ProgressBar progress={50} />}
            {error && <p className="text-red-500 mt-4">{error}</p>}
        </div>
    );
};

// --- Speech to Text ---
export const SpeechToText: React.FC = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [error, setError] = useState('');
    const recognitionRef = useRef<SpeechRecognition | null>(null);

    useEffect(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setError('Speech recognition is not supported in your browser.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            setTranscript(prev => prev.slice(0, prev.length - interimTranscript.length) + finalTranscript + interimTranscript);
        };

        recognition.onerror = (event) => {
            setError(`Speech recognition error: ${event.error}`);
            setIsListening(false);
        };
        
        recognition.onend = () => {
            setIsListening(false);
        };
        
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    const toggleListening = () => {
        if (!recognitionRef.current) return;
        
        if (isListening) {
            recognitionRef.current.stop();
        } else {
            setTranscript('');
            recognitionRef.current.start();
        }
        setIsListening(!isListening);
    };

    return (
        <div>
            <div className="flex justify-center items-center my-4">
                <Button onClick={toggleListening} variant={isListening ? 'secondary' : 'primary'} className="p-4 rounded-full h-24 w-24">
                    {isListening ? 'Stop Listening' : 'Start Listening'}
                </Button>
            </div>
            {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
            <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-700 rounded-md min-h-[100px]">
                <h3 className="font-bold mb-2">Transcript:</h3>
                <p>{transcript || '...'}</p>
            </div>
        </div>
    );
};

// --- PDF Merger ---
export const PdfMerger: React.FC = () => {
    const [files, setFiles] = useState<File[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleMerge = async () => {
        if (files.length < 2) {
            setError('Please select at least two PDF files to merge.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const mergedPdf = await PDFDocument.create();
            for (const file of files) {
                const pdfBytes = await file.arrayBuffer();
                const pdfDoc = await PDFDocument.load(pdfBytes);
                const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
                copiedPages.forEach((page) => mergedPdf.addPage(page));
            }
            const mergedPdfBytes = await mergedPdf.save();
            downloadFile(new Blob([mergedPdfBytes], { type: 'application/pdf' }), 'merged.pdf');
        } catch (e) {
            setError('Failed to merge PDFs. Please ensure all files are valid PDFs.');
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <FileDropzone onFilesChange={setFiles} acceptedFormats=".pdf" label="Upload PDF files" multiple />
            <div className="my-4">
                <Button onClick={handleMerge} disabled={loading || files.length < 2}>
                    {loading ? 'Merging...' : 'Merge PDFs'}
                </Button>
            </div>
            {loading && <ProgressBar progress={50} />}
            {error && <p className="text-red-500 mt-4">{error}</p>}
        </div>
    );
};

// --- PDF Splitter ---
export const PdfSplitter: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [pageRange, setPageRange] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSplit = async () => {
        if (!file || !pageRange) {
            setError('Please select a file and enter a page range.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const pageNumbers = new Set<number>();
            pageRange.split(',').forEach(part => {
                if (part.includes('-')) {
                    const [start, end] = part.split('-').map(Number);
                    for (let i = start; i <= end; i++) pageNumbers.add(i - 1);
                } else {
                    pageNumbers.add(Number(part) - 1);
                }
            });

            const pdfBytes = await file.arrayBuffer();
            const pdfDoc = await PDFDocument.load(pdfBytes);
            
            const indices = Array.from(pageNumbers).filter(n => n >= 0 && n < pdfDoc.getPageCount());
            if(indices.length === 0){
                throw new Error("Page range is invalid or out of bounds.");
            }

            const splitPdf = await PDFDocument.create();
            const copiedPages = await splitPdf.copyPages(pdfDoc, indices);
            copiedPages.forEach(page => splitPdf.addPage(page));

            const splitPdfBytes = await splitPdf.save();
            downloadFile(new Blob([splitPdfBytes], { type: 'application/pdf' }), 'split.pdf');
        } catch (e) {
            setError(`Failed to split PDF. ${(e as Error).message}`);
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <FileDropzone onFilesChange={(files) => setFile(files[0] || null)} acceptedFormats=".pdf" label="Upload a PDF file" />
            <div className="my-4">
                <label htmlFor="page-range" className="block font-medium mb-1">Page Ranges</label>
                <input
                    id="page-range"
                    type="text"
                    value={pageRange}
                    onChange={(e) => setPageRange(e.target.value)}
                    placeholder="e.g., 1-3, 5, 8-10"
                    className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900"
                />
            </div>
            <Button onClick={handleSplit} disabled={loading || !file || !pageRange}>
                {loading ? 'Splitting...' : 'Split PDF'}
            </Button>
            {loading && <ProgressBar progress={50} />}
            {error && <p className="text-red-500 mt-4">{error}</p>}
        </div>
    );
};

// --- Image Resizer ---
export const ImageResizer: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);
    const [quality, setQuality] = useState(0.8);
    const [maintainAspectRatio, setMaintainAspectRatio] = useState(true);
    const originalDimensionsRef = useRef({ width: 0, height: 0 });

    const handleFileChange = (files: File[]) => {
        const f = files[0];
        if (f) {
            setFile(f);
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    originalDimensionsRef.current = { width: img.width, height: img.height };
                    setWidth(img.width);
                    setHeight(img.height);
                };
                img.src = e.target?.result as string;
            };
            reader.readAsDataURL(f);
        }
    };

    const handleWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newWidth = Number(e.target.value);
        setWidth(newWidth);
        if (maintainAspectRatio && originalDimensionsRef.current.width > 0) {
            const ratio = originalDimensionsRef.current.height / originalDimensionsRef.current.width;
            setHeight(Math.round(newWidth * ratio));
        }
    };
    
    const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newHeight = Number(e.target.value);
        setHeight(newHeight);
        if (maintainAspectRatio && originalDimensionsRef.current.height > 0) {
            const ratio = originalDimensionsRef.current.width / originalDimensionsRef.current.height;
            setWidth(Math.round(newHeight * ratio));
        }
    };

    const handleResize = () => {
        if (!file) return;
        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx?.drawImage(img, 0, 0, width, height);
            canvas.toBlob((blob) => {
                if(blob) downloadFile(blob, 'resized-image.jpg');
            }, 'image/jpeg', quality);
        };
    };

    return (
        <div>
            <FileDropzone onFilesChange={handleFileChange} acceptedFormats="image/*" label="Upload an image" />
            {file && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="font-medium">Width</label>
                        <input type="number" value={width} onChange={handleWidthChange} className="w-full p-2 border rounded-md bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600" />
                    </div>
                    <div>
                        <label className="font-medium">Height</label>
                        <input type="number" value={height} onChange={handleHeightChange} className="w-full p-2 border rounded-md bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600" />
                    </div>
                    <div className="md:col-span-2 flex items-center gap-2">
                        <input type="checkbox" id="aspect-ratio" checked={maintainAspectRatio} onChange={(e) => setMaintainAspectRatio(e.target.checked)} />
                        <label htmlFor="aspect-ratio">Maintain Aspect Ratio</label>
                    </div>
                    <div className="md:col-span-2">
                        <label className="font-medium">Quality ({Math.round(quality * 100)}%)</label>
                        <input type="range" min="0.1" max="1" step="0.1" value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full" />
                    </div>
                </div>
            )}
            <div className="my-4">
                <Button onClick={handleResize} disabled={!file || width === 0 || height === 0}>
                    Resize & Download
                </Button>
            </div>
        </div>
    );
};

// --- QR Code Generator & Scanner ---
export const QrGeneratorScanner: React.FC = () => {
    const [mode, setMode] = useState<'generate' | 'scan'>('generate');
    const [text, setText] = useState('');
    const [qrCodeUrl, setQrCodeUrl] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [scannedData, setScannedData] = useState('');
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const animationFrameIdRef = useRef<number | null>(null);

    const generateQR = async () => {
        if (!text) return;
        try {
            const url = await QRCode.toDataURL(text, { width: 300 });
            setQrCodeUrl(url);
        } catch (err) {
            console.error(err);
        }
    };

    const startScan = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            streamRef.current = stream;
            if (videoRef.current) videoRef.current.srcObject = stream;
            setIsScanning(true);
            setScannedData('');
            animationFrameIdRef.current = requestAnimationFrame(tick);
        } catch (err) {
            console.error("Camera access denied:", err);
        }
    };
    
    const stopScan = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
        if (animationFrameIdRef.current) {
            cancelAnimationFrame(animationFrameIdRef.current);
        }
        setIsScanning(false);
    };

    const tick = () => {
        if (videoRef.current?.readyState === videoRef.current?.HAVE_ENOUGH_DATA) {
            const canvas = canvasRef.current;
            const video = videoRef.current;
            if(canvas && video) {
                canvas.height = video.videoHeight;
                canvas.width = video.videoWidth;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
                const imageData = ctx?.getImageData(0, 0, canvas.width, canvas.height);
                if (imageData) {
                    const code = jsQR(imageData.data, imageData.width, imageData.height);
                    if (code) {
                        setScannedData(code.data);
                        stopScan();
                    }
                }
            }
        }
        if (isScanning) {
            animationFrameIdRef.current = requestAnimationFrame(tick);
        }
    };
    
    useEffect(() => {
        return () => stopScan(); // Cleanup on unmount
    }, []);

    return (
        <div>
            <div className="flex border-b border-slate-200 dark:border-slate-700 mb-4">
                <button onClick={() => setMode('generate')} className={`px-4 py-2 ${mode === 'generate' ? 'border-b-2 border-primary text-primary' : 'text-slate-500'}`}>Generate</button>
                <button onClick={() => setMode('scan')} className={`px-4 py-2 ${mode === 'scan' ? 'border-b-2 border-primary text-primary' : 'text-slate-500'}`}>Scan</button>
            </div>
            {mode === 'generate' && (
                <div>
                    <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text or URL for QR code" className="w-full p-2 border rounded-md bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600" />
                    <Button onClick={generateQR} disabled={!text} className="my-4">Generate QR Code</Button>
                    {qrCodeUrl && <img src={qrCodeUrl} alt="Generated QR Code" className="mx-auto" />}
                </div>
            )}
            {mode === 'scan' && (
                <div className="text-center">
                    <Button onClick={isScanning ? stopScan : startScan}>{isScanning ? 'Stop Scanning' : 'Start Camera Scan'}</Button>
                    {isScanning && <video ref={videoRef} autoPlay playsInline className="w-full max-w-md mx-auto mt-4 rounded-md" />}
                    <canvas ref={canvasRef} className="hidden" />
                    {scannedData && (
                        <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
                            <h3 className="font-bold mb-2">Scanned Data:</h3>
                            <p className="break-all">{scannedData}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// --- Word to PDF ---
export const WordToPdf: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleConvert = async () => {
        if (!file) {
            setError('Please select a .docx file to convert.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const arrayBuffer = await file.arrayBuffer();
            const { value: textContent } = await mammoth.extractRawText({ arrayBuffer });

            const pdfDoc = await PDFDocument.create();
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
            const fontSize = 11;
            const pageMargin = 50;

            let page = pdfDoc.addPage();
            const { width, height } = page.getSize();
            const usableWidth = width - 2 * pageMargin;
            let y = height - pageMargin;

            const paragraphs = textContent.split('\n');
            
            for (const paragraph of paragraphs) {
                if (y < pageMargin) {
                    page = pdfDoc.addPage();
                    y = height - pageMargin;
                }

                if (paragraph.trim() === '') {
                    y -= fontSize * 1.2; // empty line
                    continue;
                }

                const words = paragraph.split(' ');
                let currentLine = '';

                for (const word of words) {
                    const potentialLine = currentLine === '' ? word : `${currentLine} ${word}`;
                    const lineWidth = font.widthOfTextAtSize(potentialLine, fontSize);

                    if (lineWidth < usableWidth) {
                        currentLine = potentialLine;
                    } else {
                        page.drawText(currentLine, { x: pageMargin, y, size: fontSize, font });
                        y -= fontSize * 1.2;
                        if (y < pageMargin) {
                            page = pdfDoc.addPage();
                            y = height - pageMargin;
                        }
                        currentLine = word;
                    }
                }
                
                page.drawText(currentLine, { x: pageMargin, y, size: fontSize, font });
                y -= fontSize * 1.2;
            }

            const pdfBytes = await pdfDoc.save();
            const outputFilename = file.name.replace(/\.docx$/, '.pdf');
            downloadFile(new Blob([pdfBytes], { type: 'application/pdf' }), outputFilename);
            
        } catch (e) {
            setError(`Failed to convert file. Please ensure it is a valid, unencrypted .docx file. The file might be corrupted or contain unsupported features.`);
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <FileDropzone 
                onFilesChange={(files) => setFile(files[0] || null)} 
                acceptedFormats=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" 
                label="Upload a Word (.docx) file" 
            />
            <div className="p-4 my-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg text-sm text-blue-700 dark:text-blue-300">
                <strong>Note:</strong> This tool converts the text content of your Word document to PDF. Advanced formatting, images, and tables may not be preserved.
            </div>
            <div className="my-4">
                <Button onClick={handleConvert} disabled={loading || !file}>
                    {loading ? 'Converting...' : 'Convert to PDF'}
                </Button>
            </div>
            {loading && <ProgressBar progress={50} />}
            {error && <p className="text-red-500 mt-4">{error}</p>}
        </div>
    );
};

// --- PDF to Word (Text Extractor) ---
export const PdfToWord: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [extractedText, setExtractedText] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleConvert = async () => {
        if (!file) {
            setError('Please select a PDF file.');
            return;
        }
        setLoading(true);
        setError('');
        setExtractedText('');
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
            let fullText = '';
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                // A more robust way to piece text together
                const pageText = textContent.items.map((item: any) => item.str).join(' ');
                fullText += pageText + '\n\n';
            }
            setExtractedText(fullText);
        } catch (e) {
            setError(`Failed to extract text from PDF. The file may be corrupt or image-based. Error: ${(e as Error).message}`);
        } finally {
            setLoading(false);
        }
    };

    const downloadTxtFile = () => {
        const blob = new Blob([extractedText], { type: 'text/plain;charset=utf-8' });
        const outputFilename = file?.name.replace(/\.pdf$/, '.txt') || 'converted.txt';
        downloadFile(blob, outputFilename);
    };

    return (
        <div>
            <FileDropzone 
                onFilesChange={(files) => setFile(files[0] || null)} 
                acceptedFormats=".pdf" 
                label="Upload a PDF file" 
            />
            <div className="p-4 my-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg text-sm text-blue-700 dark:text-blue-300">
                <strong>Note:</strong> This tool extracts text content from your PDF. Formatting, images, and tables will not be preserved. The output is a plain text file.
            </div>
            <div className="my-4">
                <Button onClick={handleConvert} disabled={loading || !file}>
                    {loading ? 'Extracting Text...' : 'Convert to Text'}
                </Button>
            </div>
            {loading && <ProgressBar progress={50} />}
            {error && <p className="text-red-500 mt-4">{error}</p>}
            {extractedText && (
                <div className="mt-4">
                    <textarea
                        readOnly
                        value={extractedText}
                        className="w-full h-48 p-3 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900"
                        aria-label="Extracted text"
                    />
                    <Button onClick={downloadTxtFile} variant="secondary" className="mt-2">
                        Download as .txt
                    </Button>
                </div>
            )}
        </div>
    );
};

// --- PDF Compressor ---
export const PdfCompressor: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [result, setResult] = useState<{ originalSize: number; newSize: number } | null>(null);

    const handleCompress = async () => {
        if (!file) {
            setError('Please select a PDF file.');
            return;
        }
        setLoading(true);
        setError('');
        setResult(null);
        try {
            const pdfBytes = await file.arrayBuffer();
            const originalSize = pdfBytes.byteLength;

            // Re-saving with pdf-lib can optimize the file structure
            const pdfDoc = await PDFDocument.load(pdfBytes, {
                ignoreEncryption: true
            });
            
            const compressedBytes = await pdfDoc.save();
            const newSize = compressedBytes.byteLength;

            setResult({ originalSize, newSize });

            const outputFilename = file.name.replace(/\.pdf$/, '-compressed.pdf');
            downloadFile(new Blob([compressedBytes], { type: 'application/pdf' }), outputFilename);

        } catch (e) {
            setError(`Failed to process PDF. It might be corrupted or encrypted. Error: ${(e as Error).message}`);
        } finally {
            setLoading(false);
        }
    };

    const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <div>
            <FileDropzone 
                onFilesChange={(files) => setFile(files[0] || null)} 
                acceptedFormats=".pdf" 
                label="Upload a PDF file to compress" 
            />
             <div className="p-4 my-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg text-sm text-blue-700 dark:text-blue-300">
                <strong>Note:</strong> This tool attempts to optimize the PDF structure. Size reduction is not guaranteed and depends on the original file. For some files, the size may slightly increase.
            </div>
            <div className="my-4">
                <Button onClick={handleCompress} disabled={loading || !file}>
                    {loading ? 'Compressing...' : 'Compress PDF'}
                </Button>
            </div>
            {loading && <ProgressBar progress={50} />}
            {error && <p className="text-red-500 mt-4">{error}</p>}
            {result && (
                <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
                    <h3 className="font-bold mb-2">Compression Result:</h3>
                    <p>Original Size: {formatBytes(result.originalSize)}</p>
                    <p>New Size: {formatBytes(result.newSize)}</p>
                    <p className="font-semibold">Reduction: {(((result.originalSize - result.newSize) / result.originalSize) * 100).toFixed(2)}%</p>
                </div>
            )}
        </div>
    );
};

// --- File Converter ---
export const FileConverter: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleConvert = async () => {
        if (!file) {
            setError('Please select a .txt file.');
            return;
        }
        if (file.type !== 'text/plain') {
            setError('Currently, only .txt to .pdf conversion is supported.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const textContent = await file.text();
            
            const pdfDoc = await PDFDocument.create();
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
            const fontSize = 11;
            const pageMargin = 50;

            let page = pdfDoc.addPage();
            const { width, height } = page.getSize();
            const usableWidth = width - 2 * pageMargin;
            let y = height - pageMargin;

            const paragraphs = textContent.split('\n');
            
            for (const paragraph of paragraphs) {
                if (y < pageMargin) {
                    page = pdfDoc.addPage();
                    y = height - pageMargin;
                }

                if (paragraph.trim() === '') {
                    y -= fontSize * 1.2;
                    continue;
                }

                const words = paragraph.split(' ');
                let currentLine = '';

                for (const word of words) {
                    const potentialLine = currentLine === '' ? word : `${currentLine} ${word}`;
                    if (font.widthOfTextAtSize(potentialLine, fontSize) < usableWidth) {
                        currentLine = potentialLine;
                    } else {
                        page.drawText(currentLine, { x: pageMargin, y, size: fontSize, font });
                        y -= fontSize * 1.2;
                        if (y < pageMargin) {
                            page = pdfDoc.addPage();
                            y = height - pageMargin;
                        }
                        currentLine = word;
                    }
                }
                
                page.drawText(currentLine, { x: pageMargin, y, size: fontSize, font });
                y -= fontSize * 1.2;
            }

            const pdfBytes = await pdfDoc.save();
            const outputFilename = file.name.replace(/\.txt$/, '.pdf');
            downloadFile(new Blob([pdfBytes], { type: 'application/pdf' }), outputFilename);
        } catch(e) {
            setError(`Failed to convert file. ${(e as Error).message}`);
        } finally {
            setLoading(false);
        }
    };
    
    return (
        <div>
            <FileDropzone 
                onFilesChange={(files) => setFile(files[0] || null)} 
                acceptedFormats=".txt" 
                label="Upload a file to convert (currently .txt to .pdf)" 
            />
             <div className="p-4 my-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg text-sm text-blue-700 dark:text-blue-300">
                <strong>Note:</strong> This is a new tool! We're starting with TXT to PDF conversion and will add more formats soon.
            </div>
            <div className="my-4">
                <Button onClick={handleConvert} disabled={loading || !file}>
                    {loading ? 'Converting...' : 'Convert File'}
                </Button>
            </div>
            {loading && <ProgressBar progress={50} />}
            {error && <p className="text-red-500 mt-4">{error}</p>}
        </div>
    );
};

// --- Placeholder for unimplemented tools ---
export const PlaceholderTool: React.FC<{ tool: Tool }> = ({ tool }) => (
  <div className="text-center">
    <div className="p-6 bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg">
      <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">{tool.title} is Not Yet Implemented</h3>
      <p className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
        This tool requires advanced file processing that is best handled on a server. For this client-side demonstration, we've focused on tools that can be implemented directly in your browser.
      </p>
    </div>
  </div>
);
