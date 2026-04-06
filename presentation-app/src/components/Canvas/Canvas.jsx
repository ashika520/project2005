import { useContext, useState, useEffect } from 'react';
import { PresentationContext } from '../../context/PresentationContext';
import Element from './Element';
import StylePanel from '../StylePanel/StylePanel';

function Canvas() {
  const { getCurrentSlide, selectElement, deselectElement, state } = useContext(PresentationContext);
  const [showStylePanel, setShowStylePanel] = useState(false);

  const slide = getCurrentSlide();

  const handleCanvasClick = (e) => {
    // Only deselect if clicking on the canvas itself, not on an element
    if (e.target === e.currentTarget) {
      deselectElement();
    }
  };

  const hasSelectedElement = state.selectedElementId !== null;

  return (
    <div className="flex flex-1 overflow-hidden bg-gradient-to-br from-gray-300 via-blue-100 to-purple-100">
      {/* Canvas Area */}
      <div
        className="flex-1 p-8 overflow-auto flex items-center justify-center"
        onClick={handleCanvasClick}
      >
        {/* Slide Container */}
        <div
          className="relative bg-white shadow-2xl rounded-xl"
          style={{
            width: '960px',
            height: '540px',
            backgroundColor: slide?.background || '#ffffff',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}
        >
          {/* Elements */}
          {slide?.elements && slide.elements.length > 0 ? (
            slide.elements.map((element) => (
              <Element key={element.id} element={element} />
            ))
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400 pointer-events-none">
              <div className="text-center">
                <p className="text-2xl font-bold mb-2">📍 Ready to create?</p>
                <p className="text-lg">Click the sidebar to add elements</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Style Panel Toggle */}
      {hasSelectedElement && (
        <button
          onClick={() => setShowStylePanel(!showStylePanel)}
          className="px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-bold hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg"
          title="Toggle style panel"
        >
          {showStylePanel ? '⊗ Close' : '◯ Style'}
        </button>
      )}

      {/* Style Panel */}
      {showStylePanel && hasSelectedElement && <StylePanel />}
    </div>
  );
}

export default Canvas;
