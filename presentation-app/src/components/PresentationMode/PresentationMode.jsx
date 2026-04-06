import { useContext, useEffect } from 'react';
import { PresentationContext } from '../../context/PresentationContext';
import Element from '../Canvas/Element';

function PresentationMode() {
  const { state, setPresentationMode, setPresentationSlide } = useContext(PresentationContext);
  const currentSlideIndex = state.presentationSlideIndex;
  const slides = state.slides;
  const currentSlide = slides[currentSlideIndex];

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setPresentationMode(false);
    } else if (e.key === 'ArrowRight' || e.key === ' ') {
      if (currentSlideIndex < slides.length - 1) {
        setPresentationSlide(currentSlideIndex + 1);
      }
    } else if (e.key === 'ArrowLeft') {
      if (currentSlideIndex > 0) {
        setPresentationSlide(currentSlideIndex - 1);
      }
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, slides.length]);

  if (!currentSlide) {
    return <div>No slide</div>;
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center">
      {/* Slide Container */}
      <div
        className="relative w-screen h-screen flex items-center justify-center"
        style={{
          backgroundColor: currentSlide.background || '#ffffff',
        }}
      >
        {/* Slide Content */}
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          <div
            className="relative"
            style={{
              width: '100%',
              height: '100%',
              position: 'relative',
            }}
          >
            {/* Elements */}
            {currentSlide.elements && currentSlide.elements.length > 0 ? (
              currentSlide.elements.map((element) => (
                <div
                  key={element.id}
                  style={{
                    position: 'absolute',
                    left: `${(element.x / 960) * 100}%`,
                    top: `${(element.y / 540) * 100}%`,
                    width: `${(element.width / 960) * 100}%`,
                    height: `${(element.height / 540) * 100}%`,
                  }}
                >
                  <Element element={element} isPresentation={true} />
                </div>
              ))
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <p className="text-4xl font-bold">Empty Slide</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex gap-6 items-center">
        {/* Previous Button */}
        <button
          onClick={() => {
            if (currentSlideIndex > 0) {
              setPresentationSlide(currentSlideIndex - 1);
            }
          }}
          disabled={currentSlideIndex === 0}
          className="px-6 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white rounded-lg font-semibold transition-all"
        >
          ← Previous
        </button>

        {/* Slide Counter */}
        <div className="px-4 py-2 bg-gray-700 text-white rounded-lg font-semibold">
          {currentSlideIndex + 1} / {slides.length}
        </div>

        {/* Next Button */}
        <button
          onClick={() => {
            if (currentSlideIndex < slides.length - 1) {
              setPresentationSlide(currentSlideIndex + 1);
            }
          }}
          disabled={currentSlideIndex === slides.length - 1}
          className="px-6 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white rounded-lg font-semibold transition-all"
        >
          Next →
        </button>

        {/* Exit Button */}
        <button
          onClick={() => setPresentationMode(false)}
          className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-all"
        >
          Exit (ESC)
        </button>
      </div>

      {/* Keyboard hints */}
      <div className="fixed top-6 right-6 text-white text-sm bg-gray-900 bg-opacity-70 p-4 rounded-lg">
        <p><strong>🎮 Controls:</strong></p>
        <p>← → : Navigate slides</p>
        <p>Space : Next slide</p>
        <p>ESC : Exit</p>
      </div>
    </div>
  );
}

export default PresentationMode;
