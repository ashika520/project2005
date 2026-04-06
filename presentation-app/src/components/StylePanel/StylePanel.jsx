import { useContext } from 'react';
import { PresentationContext } from '../../context/PresentationContext';

function StylePanel() {
  const { state, updateElement } = useContext(PresentationContext);
  const selectedElement = state.slides
    .find((s) => s.id === state.currentSlideId)
    ?.elements.find((e) => e.id === state.selectedElementId);

  if (!selectedElement) {
    return (
      <div className="w-72 bg-gradient-to-b from-gray-50 to-gray-100 border-l-2 border-gray-300 p-6 flex items-center justify-center shadow-lg">
        <p className="text-sm text-gray-500 font-semibold">✨ Select element to style</p>
      </div>
    );
  }

  const handleChange = (property, value) => {
    updateElement(state.selectedElementId, { [property]: value });
  };

  return (
    <div className="w-72 bg-gradient-to-b from-gray-50 to-gray-100 border-l-2 border-gray-300 shadow-lg overflow-y-auto">
      <div className="p-5 space-y-5">
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-3 rounded-lg -mx-5 -mt-5 mb-3">
          <h3 className="font-bold text-sm">🎨 Style Properties</h3>
          <p className="text-xs text-blue-100 mt-1">Customize selected element</p>
        </div>

        {selectedElement.type === 'text' && (
          <>
            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2">📏 Font Size</label>
              <div className="flex gap-2 items-center">
                <input
                  type="range"
                  min="8"
                  max="72"
                  value={selectedElement.fontSize || 16}
                  onChange={(e) => handleChange('fontSize', parseInt(e.target.value))}
                  className="flex-1 h-2 bg-blue-200 rounded-lg"
                />
                <span className="text-sm font-bold text-blue-600 w-8">{selectedElement.fontSize || 16}</span>
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2">⚖️ Font Weight</label>
              <select
                value={selectedElement.fontWeight || 'normal'}
                onChange={(e) => handleChange('fontWeight', e.target.value)}
                className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-sm font-semibold"
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
                <option value="600">Semi-bold</option>
              </select>
            </div>

            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2">🎨 Text Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={selectedElement.textColor || '#000000'}
                  onChange={(e) => handleChange('textColor', e.target.value)}
                  className="h-10 w-14 cursor-pointer border-2 border-gray-300 rounded-lg"
                />
                <input
                  type="text"
                  value={selectedElement.textColor || '#000000'}
                  onChange={(e) => handleChange('textColor', e.target.value)}
                  className="flex-1 border-2 border-gray-300 rounded-lg px-3 py-2 text-xs"
                />
              </div>
            </div>
          </>
        )}

        {selectedElement.type === 'shape' && (
          <>
            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2">🎨 Fill Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={selectedElement.fillColor || '#3b82f6'}
                  onChange={(e) => handleChange('fillColor', e.target.value)}
                  className="h-10 w-14 cursor-pointer border-2 border-gray-300 rounded-lg"
                />
                <input
                  type="text"
                  value={selectedElement.fillColor || '#3b82f6'}
                  onChange={(e) => handleChange('fillColor', e.target.value)}
                  className="flex-1 border-2 border-gray-300 rounded-lg px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2">🔲 Border Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={selectedElement.borderColor || '#000000'}
                  onChange={(e) => handleChange('borderColor', e.target.value)}
                  className="h-10 w-14 cursor-pointer border-2 border-gray-300 rounded-lg"
                />
                <input
                  type="text"
                  value={selectedElement.borderColor || '#000000'}
                  onChange={(e) => handleChange('borderColor', e.target.value)}
                  className="flex-1 border-2 border-gray-300 rounded-lg px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2">📏 Border Width</label>
              <div className="flex gap-2 items-center">
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={selectedElement.borderWidth || 2}
                  onChange={(e) => handleChange('borderWidth', parseInt(e.target.value))}
                  className="flex-1 h-2 bg-purple-200 rounded-lg"
                />
                <span className="text-sm font-bold text-purple-600 w-10">{selectedElement.borderWidth || 2}px</span>
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2">🔘 Border Radius</label>
              <div className="flex gap-2 items-center">
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={selectedElement.borderRadius || 0}
                  onChange={(e) => handleChange('borderRadius', parseInt(e.target.value))}
                  className="flex-1 h-2 bg-pink-200 rounded-lg"
                />
                <span className="text-sm font-bold text-pink-600 w-10">{selectedElement.borderRadius || 0}px</span>
              </div>
            </div>
          </>
        )}

        <div className="border-t-2 border-gray-300 pt-4">
          <h4 className="text-xs font-bold text-gray-700 mb-3">📍 Position & Size</h4>
          <div className="space-y-3">
            <div className="bg-white p-2 rounded border border-gray-200">
              <label className="text-xs font-bold text-gray-600 block mb-1">X</label>
              <input
                type="number"
                value={Math.round(selectedElement.x)}
                onChange={(e) => handleChange('x', parseInt(e.target.value))}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>

            <div className="bg-white p-2 rounded border border-gray-200">
              <label className="text-xs font-bold text-gray-600 block mb-1">Y</label>
              <input
                type="number"
                value={Math.round(selectedElement.y)}
                onChange={(e) => handleChange('y', parseInt(e.target.value))}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>

            <div className="bg-white p-2 rounded border border-gray-200">
              <label className="text-xs font-bold text-gray-600 block mb-1">Width</label>
              <input
                type="number"
                value={Math.round(selectedElement.width)}
                onChange={(e) => handleChange('width', parseInt(e.target.value))}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>

            <div className="bg-white p-2 rounded border border-gray-200">
              <label className="text-xs font-bold text-gray-600 block mb-1">Height</label>
              <input
                type="number"
                value={Math.round(selectedElement.height)}
                onChange={(e) => handleChange('height', parseInt(e.target.value))}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StylePanel;
