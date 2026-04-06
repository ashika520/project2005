import { useContext, useState, useRef } from 'react';
import { PresentationContext } from '../../context/PresentationContext';

function Element({ element, isPresentation = false }) {
  const { updateElement, selectElement, deleteElement, state } = useContext(PresentationContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(element.content || '');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const elementRef = useRef(null);

  const isSelected = !isPresentation && state.selectedElementId === element.id;

  // Handle text editing
  const handleTextChange = (e) => {
    setEditValue(e.target.value);
  };

  const handleTextBlur = () => {
    updateElement(element.id, { content: editValue });
    setIsEditing(false);
  };

  const handleDoubleClick = () => {
    if (element.type === 'text') {
      setIsEditing(true);
    }
  };

  // Handle dragging
  const handleMouseDown = (e) => {
    if (isPresentation || isEditing) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - element.x,
      y: e.clientY - element.y,
    });
    selectElement(element.id);
    e.stopPropagation();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;
    updateElement(element.id, { x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Handle resize
  const handleResizeStart = (e, corner) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = element.width;
    const startHeight = element.height;

    const handleResizeMove = (e) => {
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      let newWidth = startWidth + deltaX;
      let newHeight = startHeight + deltaY;

      // Minimum size
      newWidth = Math.max(30, newWidth);
      newHeight = Math.max(30, newHeight);

      updateElement(element.id, { width: newWidth, height: newHeight });
    };

    const handleResizeEnd = () => {
      document.removeEventListener('mousemove', handleResizeMove);
      document.removeEventListener('mouseup', handleResizeEnd);
    };

    document.addEventListener('mousemove', handleResizeMove);
    document.addEventListener('mouseup', handleResizeEnd);
  };

  // Handle delete
  const handleDelete = (e) => {
    e.stopPropagation();
    deleteElement(element.id);
  };

  // Render based on element type
  const renderContent = () => {
    switch (element.type) {
      case 'text':
        return isEditing ? (
          <input
            autoFocus
            type="text"
            value={editValue}
            onChange={handleTextChange}
            onBlur={handleTextBlur}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTextBlur();
            }}
            className="w-full h-full px-2 py-1 border-2 border-blue-500 outline-none resize-none"
            style={{ fontSize: `${element.fontSize || 16}px` }}
          />
        ) : (
          <div
            style={{
              fontSize: `${element.fontSize || 16}px`,
              fontWeight: element.fontWeight || 'normal',
              color: element.textColor || '#000000',
              whiteSpace: 'normal',
              wordWrap: 'break-word',
              overflow: 'hidden',
            }}
            className="p-2"
          >
            {element.content || 'Click to edit'}
          </div>
        );

      case 'shape':
        return (
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: element.fillColor || '#3b82f6',
              border: `${element.borderWidth || 2}px solid ${element.borderColor || '#000000'}`,
              borderRadius: `${element.borderRadius || 0}px`,
            }}
          />
        );

      case 'image':
        return (
          <img
            src={element.src}
            alt="Slide element"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={elementRef}
      className={`absolute ${!isPresentation && isSelected ? 'border-2 border-blue-500' : 'border-2 border-transparent'} cursor-move transition-all`}
      style={{
        left: `${element.x}px`,
        top: `${element.y}px`,
        width: `${element.width}px`,
        height: `${element.height}px`,
        zIndex: element.zIndex || 1,
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onDoubleClick={handleDoubleClick}
      onClick={(e) => {
        if (!isPresentation) {
          selectElement(element.id);
        }
        e.stopPropagation();
      }}
    >
      {renderContent()}

      {/* Selection border and controls - hidden in presentation mode */}
      {!isPresentation && isSelected && (
        <>
          {/* Delete button */}
          <button
            onClick={handleDelete}
            className="absolute -top-8 -right-8 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 text-xs font-bold"
            title="Delete element"
          >
            ×
          </button>

          {/* Resize handle */}
          <div
            className="absolute bottom-0 right-0 w-4 h-4 bg-blue-500 cursor-nwse-resize"
            onMouseDown={(e) => handleResizeStart(e, 'se')}
            title="Drag to resize"
          />
        </>
      )}
    </div>
  );
}

export default Element;
