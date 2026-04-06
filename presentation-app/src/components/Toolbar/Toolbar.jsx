import { useContext } from 'react';
import { PresentationContext, ACTIONS } from '../../context/PresentationContext';
import { exportAsJSON, importFromJSON } from '../../utils/elements';
import Logo from '../Logo/Logo';

function Toolbar() {
  const { state, addSlide, setSidebarTab, dispatch, setPresentationMode } = useContext(PresentationContext);

  const handleNewPresentation = () => {
    if (confirm('Create a new presentation? Unsaved changes will be lost.')) {
      window.location.reload();
    }
  };

  const handleExport = () => {
    exportAsJSON(state, 'presentation.json');
  };

  const handleImport = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const importedData = await importFromJSON(file);
        if (!importedData || !importedData.slides) {
          alert('Invalid presentation JSON.');
          return;
        }
        if (!confirm('Load this presentation and replace current content?')) return;
        dispatch({ type: ACTIONS.LOAD_PRESENTATION, payload: importedData });
      } catch (err) {
        console.error(err);
        alert('Failed to import JSON: ' + err.message);
      }
    };
    input.click();
  };

  const handlePresent = () => {
    setPresentationMode(true);
  };

  const handleCompiler = () => {
    // Replace with your compiler URL/path
    window.open('/compiler', '_blank'); // or use window.location.href if same tab
  };

  const handleDesign = () => {
    setSidebarTab('design');
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 border-b border-blue-800 px-6 py-4 flex items-center justify-between shadow-lg">
      {/* Left section - File options */}
      <div className="flex gap-2 items-center">
        <button
          onClick={handleNewPresentation}
          className="px-4 py-2 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-all transform hover:scale-105 text-sm font-semibold border border-white border-opacity-30 flex items-center gap-2"
        >
          <span className="text-lg">📄</span>
          New
        </button>
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-all transform hover:scale-105 text-sm font-semibold border border-white border-opacity-30 flex items-center gap-2"
        >
          <span className="text-lg">💾</span>
          Export
        </button>
        
        {/* Divider */}
        <div className="h-6 w-px bg-white bg-opacity-30 mx-2"></div>

        {/* Import Button */}
        <button
          onClick={handleImport}
          className="px-4 py-2 bg-teal-400 text-white rounded-lg hover:bg-teal-300 transition-all transform hover:scale-105 text-sm font-semibold flex items-center gap-2 shadow-md"
        >
          <span className="text-lg">📁</span>
          Import
        </button>

        {/* Compiler Button */}
        <button
          onClick={handleCompiler}
          className="px-4 py-2 bg-yellow-400 text-gray-800 rounded-lg hover:bg-yellow-300 transition-all transform hover:scale-105 text-sm font-semibold flex items-center gap-2 shadow-md"
        >
          <span className="text-lg">⚙️</span>
          Compiler
        </button>

        {/* Design Button */}
        <button
          onClick={handleDesign}
          className="px-4 py-2 bg-pink-400 text-white rounded-lg hover:bg-pink-300 transition-all transform hover:scale-105 text-sm font-semibold flex items-center gap-2 shadow-md"
        >
          <span className="text-lg">🎨</span>
          Design
        </button>
      </div>

      {/* Middle section - Logo */}
      <div className="flex-1 flex items-center justify-center">
        <div 
          className="hover:scale-105 transition-transform duration-300 cursor-pointer filter drop-shadow-lg hover:drop-shadow-2xl"
          onClick={() => window.location.href = '/'}
          title="Home"
        >
          <Logo />
        </div>
      </div>

      {/* Right section - Presentation mode */}
      <button
        onClick={handlePresent}
        className="px-5 py-2 bg-green-400 text-gray-800 rounded-lg hover:bg-green-300 transition-all transform hover:scale-105 text-sm font-semibold shadow-md flex items-center gap-2"
      >
        <span className="text-lg">▶</span>
        Present
      </button>
    </div>
  );
}

export default Toolbar;
