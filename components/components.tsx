import React, { useState, useCallback } from 'react';
import { Tool, ToolId } from '../types';
import { ICONS } from '../constants';

// --- ThemeToggle ---
interface ThemeToggleProps {
  theme: string;
  toggleTheme: () => void;
}
export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => (
  <button onClick={toggleTheme} className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
    {theme === 'light' ? 
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg> : 
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
    }
  </button>
);

// --- Header ---
interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
  goHome: () => void;
}
export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, goHome }) => (
  <header className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-sm z-10 border-b border-slate-200 dark:border-slate-800">
    <div className="container mx-auto px-4 py-3 flex justify-between items-center">
      <div onClick={goHome} className="flex items-center gap-3 cursor-pointer">
        <ICONS.FileIcon className="w-8 h-8 text-primary" />
        <h1 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100">SmartFileTools</h1>
      </div>
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
    </div>
  </header>
);

// --- AdPlaceholder ---
interface AdPlaceholderProps {
  type: 'banner' | 'sidebar' | 'bottom';
}
export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ type }) => {
  const styles = {
    banner: 'h-24 mb-6',
    sidebar: 'h-96',
    bottom: 'h-24 mt-4',
  };
  return (
    <div className={`bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 text-sm ${styles[type]}`}>
      Ad Placeholder
    </div>
  );
};


// --- Card ---
interface CardProps {
  tool: Tool;
  onSelect: (id: ToolId) => void;
}
export const Card: React.FC<CardProps> = ({ tool, onSelect }) => (
  <div
    onClick={() => onSelect(tool.id)}
    className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
  >
    <div className="mb-4 p-4 bg-primary-light dark:bg-slate-700 rounded-full">
      <tool.icon className="w-8 h-8 text-primary dark:text-secondary" />
    </div>
    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{tool.title}</h3>
    <p className="text-sm text-slate-600 dark:text-slate-400">{tool.description}</p>
  </div>
);

// --- Dashboard ---
interface DashboardProps {
  tools: Tool[];
  onSelectTool: (id: ToolId) => void;
}
export const Dashboard: React.FC<DashboardProps> = ({ tools, onSelectTool }) => (
  <div className="animate-fade-in">
    <h2 className="text-3xl font-bold text-center mb-2 text-slate-800 dark:text-slate-100">Your All-in-One Toolkit</h2>
    <p className="text-center text-slate-500 dark:text-slate-400 mb-8">Effortlessly manage your files and data with our comprehensive suite of online utilities.</p>
    
    <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-xl shadow-md mb-8 border border-slate-200 dark:border-slate-700">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 text-center md:text-left">Welcome to SmartFileTools!</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-4">
        SmartFileTools is your go-to destination for a wide range of file and data manipulation tasks, all performed securely within your browser. We've designed a powerful, intuitive, and privacy-focused toolkit to help you with your daily digital needs—no uploads to external servers required for most tools.
      </p>
      
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 mt-6">
        <div>
          <h4 className="font-semibold text-lg text-slate-800 dark:text-slate-200 mb-2">What Can You Do?</h4>
          <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400">
            <li><strong className="font-medium text-slate-700 dark:text-slate-300">PDF Magic:</strong> Merge, split, compress, and convert PDF documents with ease.</li>
            <li><strong className="font-medium text-slate-700 dark:text-slate-300">Text & Audio:</strong> Summarize articles, extract text from images (OCR), and convert text to speech or vice-versa.</li>
            <li><strong className="font-medium text-slate-700 dark:text-slate-300">Image Utilities:</strong> Resize images to perfect dimensions and generate or scan QR codes instantly.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg text-slate-800 dark:text-slate-200 mb-2">How It Works</h4>
           <ol className="list-decimal list-inside space-y-2 text-slate-600 dark:text-slate-400">
             <li><strong className="font-medium text-slate-700 dark:text-slate-300">Select a Tool:</strong> Browse our collection and click on the tool that fits your needs.</li>
             <li><strong className="font-medium text-slate-700 dark:text-slate-300">Provide Your Input:</strong> Upload your file, paste your text, or record your audio.</li>
             <li><strong className="font-medium text-slate-700 dark:text-slate-300">Get Instant Results:</strong> Our tools process your data in seconds. Download or copy your output.</li>
          </ol>
        </div>
      </div>
       <p className="text-center text-slate-500 dark:text-slate-400 mt-8 font-semibold">
        Ready to get started? Choose a tool below!
      </p>
    </div>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tools.map(tool => (
        <Card key={tool.id} tool={tool} onSelect={onSelectTool} />
      ))}
    </div>
  </div>
);

// --- ToolWrapper ---
interface ToolWrapperProps {
  tool: Tool;
  onBack: () => void;
  children: React.ReactNode;
}
export const ToolWrapper: React.FC<ToolWrapperProps> = ({ tool, onBack, children }) => (
  <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-xl shadow-lg animate-fade-in">
    <button onClick={onBack} className="flex items-center gap-2 text-sm text-primary dark:text-secondary-light hover:underline mb-6">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"></path><polyline points="12 19 5 12 12 5"></polyline></svg>
      Back to Tools
    </button>
    <div className="flex items-center gap-4 mb-6">
       <div className="p-3 bg-primary-light dark:bg-slate-700 rounded-full">
        <tool.icon className="w-6 h-6 text-primary dark:text-secondary" />
       </div>
       <div>
         <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{tool.title}</h2>
         <p className="text-slate-500 dark:text-slate-400">{tool.description}</p>
      </div>
    </div>
    <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
        {children}
    </div>
  </div>
);

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ children, className, variant = 'primary', ...props }, ref) => {
  const baseClasses = "px-4 py-2 rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";
  const variantClasses = {
    primary: "bg-primary hover:bg-primary-dark text-white focus:ring-primary",
    secondary: "bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 focus:ring-slate-500"
  };

  return (
    <button ref={ref} className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
});

// --- FileDropzone ---
interface FileDropzoneProps {
    onFilesChange: (files: File[]) => void;
    acceptedFormats: string;
    label: string;
    multiple?: boolean;
}
export const FileDropzone: React.FC<FileDropzoneProps> = ({ onFilesChange, acceptedFormats, label, multiple = false }) => {
    const [files, setFiles] = useState<File[]>([]);
    const [isDragging, setIsDragging] = useState(false);

    const handleFiles = (selectedFiles: FileList) => {
        const fileArray = Array.from(selectedFiles);
        const newFiles = multiple ? [...files, ...fileArray] : fileArray;
        setFiles(newFiles);
        onFilesChange(newFiles);
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };
    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFiles(e.dataTransfer.files);
            e.dataTransfer.clearData();
        }
    };
    
    const removeFile = (fileName: string) => {
        const newFiles = files.filter(f => f.name !== fileName);
        setFiles(newFiles);
        onFilesChange(newFiles);
    }

    return (
        <div 
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-300 ${isDragging ? 'border-primary bg-primary-light dark:bg-slate-700' : 'border-slate-300 dark:border-slate-600 hover:border-primary'}`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            <input
                type="file"
                id="file-upload"
                className="hidden"
                accept={acceptedFormats}
                multiple={multiple}
                onChange={(e) => e.target.files && handleFiles(e.target.files)}
            />
            <label htmlFor="file-upload" className="cursor-pointer">
                <div className="flex flex-col items-center">
                    <ICONS.FileIcon className="w-12 h-12 text-slate-400 mb-4" />
                    <p className="text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="text-xs text-slate-400 mt-1">or drag and drop</p>
                    {files.length > 0 && (
                        <div className="mt-4 text-sm font-medium w-full max-h-32 overflow-y-auto">
                            {files.map(f => (
                                <div key={f.name} className="flex items-center justify-between bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full mb-1">
                                    <span className="truncate">{f.name}</span>
                                    {(multiple || files.length > 1) && 
                                        <button 
                                            onClick={(e) => { e.preventDefault(); removeFile(f.name); }} 
                                            className="ml-2 text-red-500 hover:text-red-700 text-lg leading-none flex-shrink-0"
                                            aria-label={`Remove ${f.name}`}
                                        >&times;</button>
                                    }
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </label>
        </div>
    );
};

// --- ProgressBar ---
interface ProgressBarProps {
    progress: number;
}
export const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => (
    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
        <div 
            className="bg-primary h-2.5 rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}>
        </div>
    </div>
);