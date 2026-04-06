import { useState, useContext } from 'react';
import { PresentationContext } from '../../context/PresentationContext';
import { createTextElement, createShapeElement } from '../../utils/elements';

function Sidebar() {
  const { addElement, state, setSidebarTab, applyTheme, applyLayout } = useContext(PresentationContext);
  const activeTab = state.activeSidebarTab || 'text';

  const handleAddText = () => {
    addElement(createTextElement(50, 50));
  };

  const handleAddShape = (shapeType) => {
    addElement(createShapeElement(shapeType, 50, 50));
  };

  const handleAddImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target.result;
          addElement({
            id: `image-${Date.now()}`,
            type: 'image',
            x: 50,
            y: 50,
            width: 150,
            height: 150,
            src: imageUrl,
            rotation: 0,
            zIndex: 1,
          });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  return (
    <div className="w-72 bg-gradient-to-b from-gray-50 to-gray-100 border-r-2 border-gray-300 shadow-lg flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-4">
        <h2 className="text-lg font-bold">✨ Design Studio</h2>
        <p className="text-xs text-blue-100 mt-1">Pro-level themes and layout options</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b-2 border-gray-300 bg-white">
        <button
          onClick={() => setSidebarTab('text')}
          className={`flex-1 py-3 px-4 text-sm font-bold transition-all transform hover:scale-105 ${
            activeTab === 'text'
              ? 'border-b-4 border-blue-500 text-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          📝 Text
        </button>
        <button
          onClick={() => setSidebarTab('elements')}
          className={`flex-1 py-3 px-4 text-sm font-bold transition-all transform hover:scale-105 ${
            activeTab === 'elements'
              ? 'border-b-4 border-purple-500 text-purple-600 bg-purple-50'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          🔷 Shapes
        </button>
        <button
          onClick={() => setSidebarTab('uploads')}
          className={`flex-1 py-3 px-4 text-sm font-bold transition-all transform hover:scale-105 ${
            activeTab === 'uploads'
              ? 'border-b-4 border-pink-500 text-pink-600 bg-pink-50'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          🖼️ Media
        </button>
        <button
          onClick={() => setSidebarTab('design')}
          className={`flex-1 py-3 px-4 text-sm font-bold transition-all transform hover:scale-105 ${
            activeTab === 'design'
              ? 'border-b-4 border-indigo-500 text-indigo-600 bg-indigo-50'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          🎯 Design
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {activeTab === 'text' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-2 border-blue-200">
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="text-xl">📝</span>
                Text Tools
              </h3>
              <button
                onClick={handleAddText}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 font-bold text-sm shadow-md"
              >
                + Add Text Box
              </button>
              <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                💡 Add editable text boxes to your slide. Double-click to edit, customize fonts and colors.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'elements' && (
          <div className="space-y-3">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border-2 border-purple-200">
              <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-xl">🔷</span>
                Shapes
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => handleAddShape('rectangle')}
                  className="w-full py-2 px-4 border-2 border-blue-500 text-blue-600 bg-white rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 text-sm font-bold shadow-sm"
                >
                  ▭ Rectangle
                </button>
                <button
                  onClick={() => handleAddShape('circle')}
                  className="w-full py-2 px-4 border-2 border-purple-500 text-purple-600 bg-white rounded-full hover:bg-purple-50 transition-all transform hover:scale-105 text-sm font-bold shadow-sm"
                >
                  ● Circle
                </button>
                <button
                  onClick={() => handleAddShape('triangle')}
                  className="w-full py-2 px-4 border-2 border-pink-500 text-pink-600 bg-white rounded-lg hover:bg-pink-50 transition-all transform hover:scale-105 text-sm font-bold shadow-sm"
                >
                  ▲ Triangle
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                💡 Create geometric shapes with custom colors, borders, and rounded corners.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'uploads' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border-2 border-green-200">
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="text-xl">🖼️</span>
                Media Upload
              </h3>
              <button
                onClick={handleAddImage}
                className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105 font-bold text-sm shadow-md"
              >
                + Upload Image
              </button>
              <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                💡 Upload PNG, JPG, GIF, or WebP images. Resize and position freely.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'design' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-4 border-2 border-indigo-200">
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="text-xl">🎯</span>
                Themes
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => applyTheme({ background: '#e8f0ff' })}
                  className="text-left p-3 border border-indigo-300 rounded-lg bg-white hover:bg-indigo-50 transition-all shadow-sm"
                >
                  <div className="font-semibold text-indigo-700">Modern Blue</div>
                  <div className="text-xs text-gray-500">Clean professional title slide style</div>
                </button>
                <button
                  onClick={() => applyTheme({ background: '#1f2937' })}
                  className="text-left p-3 border border-indigo-300 rounded-lg bg-white hover:bg-indigo-50 transition-all shadow-sm"
                >
                  <div className="font-semibold text-indigo-700">Dark Elegance</div>
                  <div className="text-xs text-gray-500">High-contrast theme for bold slides</div>
                </button>
                <button
                  onClick={() => applyTheme({ background: '#f8fafc' })}
                  className="text-left p-3 border border-indigo-300 rounded-lg bg-white hover:bg-indigo-50 transition-all shadow-sm"
                >
                  <div className="font-semibold text-indigo-700">Calm Minimal</div>
                  <div className="text-xs text-gray-500">Soft palette with subtle accents</div>
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                💡 Pick a visual identity for your presentation. (Theme moves apply slide background instantly.)
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg p-4 border-2 border-cyan-200">
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="text-xl">📐</span>
                Layouts
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() =>
                    applyLayout({
                      elements: [
                        { id: `text-${Date.now()}`, type: 'text', x: 40, y: 30, width: 420, height: 80, content: 'Title', fontSize: 40, fontWeight: 'bold', textColor: '#111827', backgroundColor: 'transparent', borderRadius: 0, zIndex: 1 },
                        { id: `text-${Date.now()+1}`, type: 'text', x: 40, y: 130, width: 420, height: 60, content: 'Subtitle / description goes here', fontSize: 18, fontWeight: 'normal', textColor: '#374151', backgroundColor: 'transparent', borderRadius: 0, zIndex: 1 },
                      ],
                    })
                  }
                  className="w-full text-left p-3 border border-cyan-300 rounded-lg bg-white hover:bg-cyan-50 transition-all shadow-sm"
                >
                  <div className="font-semibold text-cyan-700">Title + Content</div>
                  <div className="text-xs text-gray-500">Heading on top + body block below</div>
                </button>
                <button
                  onClick={() =>
                    applyLayout({
                      elements: [
                        { id: `text-${Date.now()}`, type: 'text', x: 36, y: 40, width: 220, height: 60, content: 'Left side text', fontSize: 28, fontWeight: 'bold', textColor: '#111827', backgroundColor: 'transparent', borderRadius: 0, zIndex: 1 },
                        { id: `text-${Date.now()+1}`, type: 'text', x: 36, y: 120, width: 220, height: 90, content: 'Description block', fontSize: 16, fontWeight: 'normal', textColor: '#374151', backgroundColor: 'transparent', borderRadius: 0, zIndex: 1 },
                        { id: `image-${Date.now()+2}`, type: 'image', x: 280, y: 40, width: 250, height: 140, src: '', rotation: 0, zIndex: 1 },
                      ],
                    })
                  }
                  className="w-full text-left p-3 border border-cyan-300 rounded-lg bg-white hover:bg-cyan-50 transition-all shadow-sm"
                >
                  <div className="font-semibold text-cyan-700">2-Column Split</div>
                  <div className="text-xs text-gray-500">Side-by-side text and image/placeholders</div>
                </button>
                <button
                  onClick={() =>
                    applyLayout({
                      elements: [
                        { id: `text-${Date.now()}`, type: 'text', x: 40, y: 40, width: 220, height: 60, content: 'Feature One', fontSize: 20, fontWeight: 'bold', textColor: '#111827', backgroundColor: 'transparent', borderRadius: 0, zIndex: 1 },
                        { id: `text-${Date.now()+1}`, type: 'text', x: 40, y: 110, width: 220, height: 40, content: 'Detail text here', fontSize: 14, fontWeight: 'normal', textColor: '#4b5563', backgroundColor: 'transparent', borderRadius: 0, zIndex: 1 },
                        { id: `text-${Date.now()+2}`, type: 'text', x: 280, y: 40, width: 220, height: 60, content: 'Feature Two', fontSize: 20, fontWeight: 'bold', textColor: '#111827', backgroundColor: 'transparent', borderRadius: 0, zIndex: 1 },
                        { id: `text-${Date.now()+3}`, type: 'text', x: 280, y: 110, width: 220, height: 40, content: 'Detail text here', fontSize: 14, fontWeight: 'normal', textColor: '#4b5563', backgroundColor: 'transparent', borderRadius: 0, zIndex: 1 },
                      ],
                    })
                  }
                  className="w-full text-left p-3 border border-cyan-300 rounded-lg bg-white hover:bg-cyan-50 transition-all shadow-sm"
                >
                  <div className="font-semibold text-cyan-700">Feature Grid</div>
                  <div className="text-xs text-gray-500">Three block cards for features/data</div>
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                💡 Start a new slide structure quickly. You can adjust exact positions after insertion.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-gray-100 to-gray-200 border-t-2 border-gray-300 px-4 py-3">
        <p className="text-xs text-gray-600 text-center">
          🎨 Select an element and click the style panel to customize
        </p>
      </div>
    </div>
  );
}

export default Sidebar;
