import React, { useState, useEffect } from 'react';
import { Header, Dashboard, ToolWrapper, AdPlaceholder } from './components/components';
import { 
    TextSummarizer, 
    ImageToTextOCR, 
    PlagiarismChecker, 
    TextToSpeech, 
    SpeechToText, 
    WordCounter,
    PdfMerger,
    PdfSplitter,
    ImageResizer,
    QrGeneratorScanner,
    WordToPdf,
    PdfToWord,
    PdfCompressor,
    FileConverter
} from './tools/Tools';
import { TOOLS } from './constants';
import { Tool, ToolId } from './types';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool | null>(null);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const selectTool = (toolId: ToolId) => {
    const tool = TOOLS.find(t => t.id === toolId);
    if (tool) setActiveTool(tool);
  };

  const goHome = () => {
    setActiveTool(null);
  };

  const renderTool = () => {
    if (!activeTool) return null;

    const ToolComponent = {
      'text-summarizer': TextSummarizer,
      'image-to-text': ImageToTextOCR,
      'plagiarism-checker': PlagiarismChecker,
      'text-to-speech': TextToSpeech,
      'speech-to-text': SpeechToText,
      'word-counter': WordCounter,
      'pdf-merger': PdfMerger,
      'pdf-splitter': PdfSplitter,
      'image-resizer': ImageResizer,
      'qr-generator-scanner': QrGeneratorScanner,
      'word-to-pdf': WordToPdf,
      'pdf-to-word': PdfToWord,
      'pdf-compressor': PdfCompressor,
      'file-converter': FileConverter,
    }[activeTool.id];
    
    return <ToolComponent />;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} goHome={goHome} />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <AdPlaceholder type="banner" />
        <div className="flex">
          <div className="hidden md:block w-1/4 pr-8">
             <AdPlaceholder type="sidebar" />
          </div>
          <div className="w-full md:w-3/4">
            {activeTool ? (
              <ToolWrapper tool={activeTool} onBack={goHome}>
                {renderTool()}
              </ToolWrapper>
            ) : (
              <Dashboard tools={TOOLS} onSelectTool={selectTool} />
            )}
          </div>
        </div>
      </main>
      <footer className="w-full text-center p-4 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700">
         <AdPlaceholder type="bottom" />
         <p className="mt-4">&copy; {new Date().getFullYear()} SmartFileTools. All rights reserved. A conceptual UI showcase.</p>
      </footer>
    </div>
  );
};

export default App;
