// Generate unique ID
export const generateId = (prefix = 'element') => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Create default element properties
export const createTextElement = (x = 50, y = 50) => ({
  id: generateId('text'),
  type: 'text',
  x,
  y,
  width: 200,
  height: 50,
  content: 'Click to edit text',
  fontSize: 16,
  fontWeight: 'normal',
  textColor: '#000000',
  backgroundColor: 'transparent',
  borderColor: '#cccccc',
  borderWidth: 0,
  borderRadius: 0,
  rotation: 0,
  zIndex: 1,
});

export const createShapeElement = (type = 'rectangle', x = 50, y = 50) => ({
  id: generateId('shape'),
  type: 'shape',
  shapeType: type,
  x,
  y,
  width: 100,
  height: 100,
  fillColor: '#3b82f6',
  borderColor: '#000000',
  borderWidth: 2,
  borderRadius: type === 'rectangle' ? 0 : 50,
  rotation: 0,
  zIndex: 1,
});

export const createImageElement = (imageUrl, x = 50, y = 50) => ({
  id: generateId('image'),
  type: 'image',
  x,
  y,
  width: 150,
  height: 150,
  src: imageUrl,
  rotation: 0,
  zIndex: 1,
});

// Local storage functions
const STORAGE_KEY = 'presentation-app';

export const savePresentation = (presentationData) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(presentationData));
    return true;
  } catch (error) {
    console.error('Failed to save presentation:', error);
    return false;
  }
};

export const loadPresentation = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load presentation:', error);
    return null;
  }
};

// Export as JSON
export const exportAsJSON = (presentationData, fileName = 'presentation.json') => {
  const dataStr = JSON.stringify(presentationData, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};

// Import from JSON
export const importFromJSON = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        resolve(data);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
};
