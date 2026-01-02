
import React from 'react';

interface ExtensionGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExtensionGuide: React.FC<ExtensionGuideProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="bg-blue-600 px-6 py-4 flex items-center justify-between shrink-0">
          <h3 className="text-white font-bold flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span>Technical Roadmap: Standalone to Extension</span>
          </h3>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto space-y-8">
          <div>
            <h4 className="font-bold text-gray-900 mb-2">Architectural Difference</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              This web version acts as a powerful demonstration. In a production browser extension, the core AI logic remains identical, but the data source shifts from external searching to direct on-page DOM parsing for instant analysis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-bold text-blue-600 text-sm flex items-center space-x-2">
                <span className="bg-blue-100 w-5 h-5 rounded-full flex items-center justify-center text-[10px]">1</span>
                <span>Content Injection</span>
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Use a <code className="bg-gray-100 px-1 rounded">content_script.js</code> to access YouTube's internal transcript data directly from the browser tab.
              </p>
              <pre className="bg-gray-900 text-blue-300 p-3 rounded-xl text-[10px] overflow-x-auto font-mono">
{`const text = document.querySelector(
  '#segments-container'
)?.innerText;`}
              </pre>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-green-600 text-sm flex items-center space-x-2">
                <span className="bg-green-100 w-5 h-5 rounded-full flex items-center justify-center text-[10px]">2</span>
                <span>Manifest Config</span>
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Define permissions in the manifest to allow scripting and tab access for seamless integration.
              </p>
              <pre className="bg-gray-900 text-green-400 p-3 rounded-xl text-[10px] overflow-x-auto font-mono">
{`{
  "permissions": [
    "activeTab",
    "scripting"
  ]
}`}
              </pre>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 p-6 flex justify-end shrink-0">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExtensionGuide;
