import { useContext } from 'react';
import { PresentationContext } from '../../context/PresentationContext';

function SlideList() {
  const { state, addSlide, setCurrentSlide, deleteSlide } = useContext(PresentationContext);

  return (
    <div className="bg-gradient-to-r from-gray-100 to-gray-200 border-t-2 border-gray-400 px-6 py-5 flex gap-4 overflow-x-auto shadow-inner">
      {/* Slide thumbnails */}
      {state.slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`flex-shrink-0 relative cursor-pointer transition-all transform hover:scale-110 ${
            state.currentSlideId === slide.id ? 'ring-4 ring-blue-500 ring-offset-2' : 'hover:ring-2 hover:ring-gray-400 hover:ring-offset-1'
          }`}
          onClick={() => setCurrentSlide(slide.id)}
        >
          {/* Thumbnail */}
          <div
            className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            style={{ width: '160px', height: '90px' }}
          >
            <div
              className="w-full h-full flex flex-col items-center justify-center text-xs font-semibold text-gray-700 bg-gradient-to-br from-gray-50 to-white p-2"
              style={{ backgroundColor: slide.background || '#ffffff' }}
            >
              <span className="text-lg mb-1">📊</span>
              <span className="text-center truncate">{slide.elements.length} items</span>
            </div>
          </div>

          {/* Slide name and number */}
          <div className="mt-2">
            <p className="text-xs font-bold text-gray-700 truncate w-40">
              Slide {index + 1}
            </p>
            <p className="text-xs text-gray-500">{slide.name}</p>
          </div>

          {/* Delete button */}
          {state.slides.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm(`Delete ${slide.name}?`)) {
                  deleteSlide(slide.id);
                }
              }}
              className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 text-xs font-bold opacity-0 hover:opacity-100 transition-all transform hover:scale-125 shadow-lg"
            >
              ×
            </button>
          )}
        </div>
      ))}

      {/* Divider */}
      <div className="h-24 w-px bg-gray-400 opacity-50"></div>

      {/* Add slide button */}
      <button
        onClick={addSlide}
        className="flex-shrink-0 w-44 h-24 border-3 border-dashed border-blue-400 rounded-lg flex flex-col items-center justify-center hover:border-blue-600 hover:bg-blue-50 transition-all transform hover:scale-105 group"
      >
        <div className="text-center">
          <p className="text-4xl group-hover:scale-125 transition-transform">+</p>
          <p className="text-sm font-bold text-gray-700 mt-1">New Slide</p>
          <p className="text-xs text-gray-500">Click to add</p>
        </div>
      </button>
    </div>
  );
}

export default SlideList;
