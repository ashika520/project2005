# 🎨 Presentation Editor - PowerPoint/Canva Clone

A modern, web-based presentation editor built with React and Vite. Create beautiful presentations with an intuitive drag-and-drop interface.

## 📋 Features

### Core Features
- **Slide Management**: Create, delete, and organize multiple slides
- **Element Creation**: Add text boxes, shapes, and images to slides
- **Drag & Drop**: Move and resize elements freely on the canvas
- **Style Editing**: Customize colors, fonts, sizes, and positioning
- **Local Storage**: Auto-save your presentations to browser storage
- **Export**: Export presentations as JSON files

### Supported Elements
- **Text Boxes**: Fully editable text with font size, weight, and color controls
- **Shapes**: Rectangles, circles, and triangles with customizable fill and borders
- **Images**: Upload and position images from your device

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Navigate to the project directory
cd presentation-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173/`

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar/          # Left panel with Element/Text/Media options
│   │   └── Sidebar.jsx
│   ├── Canvas/           # Central editing area
│   │   ├── Canvas.jsx
│   │   └── Element.jsx   # Individual element renderer
│   ├── Toolbar/          # Top toolbar with File/Present options
│   │   └── Toolbar.jsx
│   ├── SlideList/        # Bottom panel with slide thumbnails
│   │   └── SlideList.jsx
│   └── StylePanel/       # Right panel for styling selected elements
│       └── StylePanel.jsx
├── context/
│   └── PresentationContext.jsx  # State management with React Context
├── utils/
│   └── elements.js      # Utility functions for element creation & storage
├── App.jsx              # Main app component
├── App.css              # Global styles
├── index.css            # Tailwind CSS directives
└── main.jsx            # React entry point
```

## 🎯 How to Use

### Creating a Presentation

1. **Add Text**
   - Click the "📝 Text" tab in the sidebar
   - Click "+ Add Text Box"
   - Double-click the text on the canvas to edit it
   - Adjust font size, weight, and color in the Style Panel

2. **Add Shapes**
   - Click the "🔷 Shapes" tab in the sidebar
   - Choose a shape (Rectangle, Circle, Triangle)
   - Customize fill color, border, and radius in the Style Panel

3. **Add Images**
   - Click the "🖼️ Media" tab in the sidebar
   - Click "+ Upload Image"
   - Select an image from your device

### Editing Elements

1. **Select**: Click an element to select it (blue border appears)
2. **Move**: Click and drag to reposition
3. **Resize**: Drag the resize handle (bottom-right corner)
4. **Delete**: Click the × button in the top-right corner
5. **Style**: Open the Style Panel with the ◯ button to customize appearance

### Managing Slides

- **Add Slide**: Click the "+ Add Slide" button at the bottom
- **Switch Slides**: Click a slide thumbnail to make it active
- **Delete Slide**: Hover over a thumbnail and click the × button
- **View Count**: Each thumbnail shows the number of elements on that slide

### Saving and Exporting

- **Auto-Save**: Your presentation is automatically saved to browser storage
- **Export**: Click "💾 Export" in the toolbar to download as JSON

## 🎨 Component Details

### Sidebar Component
Provides quick access to add elements:
- **Text Tab**: Add editable text boxes
- **Shapes Tab**: Add geometric shapes (rectangle, circle, triangle)
- **Media Tab**: Upload images from your device

### Canvas Component
Main editing area with:
- Slide preview (960x540px)
- Element rendering and selection
- Drag-to-move and resize functionality
- Style Panel toggle button

### Element Component
Renders individual elements with:
- Type-specific rendering (text, shape, image)
- Drag and resize handlers
- Selection border and control buttons
- Double-click text editing

### StylePanel Component
Advanced styling options for selected elements:
- **Text Elements**: Font size, weight, color
- **Shape Elements**: Fill color, border color, border width, border radius
- **All Elements**: Position (X, Y), Width, Height

### Toolbar Component
Top toolbar with:
- **New**: Create a new presentation
- **Export**: Download presentation as JSON
- **Present**: (Coming soon) Presentation mode

### SlideList Component
Bottom panel showing:
- Slide thumbnails with element counts
- Quick slide navigation
- Add/delete slide buttons

## 💾 Local Storage

The presentation is automatically saved to browser localStorage whenever changes are made. The data is stored under the key `presentation-app-data` as a JSON object containing:
- All slides and their IDs
- Elements on each slide with full properties
- Current slide ID
- Selected element ID

Data persists until manually cleared via browser storage settings.

## 🔧 Technical Stack

- **React 18**: Component-based UI framework
- **Vite**: Lightning-fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Context API**: State management
- **React Hooks**: useState, useContext, useCallback, useEffect

## 📝 Code Examples

### Creating a New Text Element

```javascript
import { createTextElement } from './utils/elements';

const newText = createTextElement(100, 100);
addElement(newText);
```

### Updating Element Properties

```javascript
updateElement(elementId, {
  fontSize: 24,
  textColor: '#ff0000',
  fontWeight: 'bold'
});
```

### Exporting Presentation

```javascript
import { exportAsJSON } from './utils/elements';

const handleExport = () => {
  exportAsJSON(state, 'my-presentation.json');
};
```

## 🚧 Bonus Features (Implemented)

✅ Drag & drop elements
✅ Local storage auto-save
✅ JSON export
✅ Element deletion with confirmation
✅ Slide thumbnail navigation
✅ Real-time style editing
✅ Image upload support
✅ Multiple shape types

## 📚 Future Enhancements

- [ ] Presentation mode (slide show view)
- [ ] Undo/Redo functionality
- [ ] Keyboard shortcuts
- [ ] Element duplication
- [ ] Alignment tools (snap to grid)
- [ ] Layer management (bring to front/send back)
- [ ] Presentation sharing
- [ ] PDF export
- [ ] Custom fonts
- [ ] Animations

## 🐛 Common Issues

### Changes not persisting?
- Check if localStorage is enabled in your browser
- Try clearing browser cache and reloading

### Dragging feels laggy?
- This is normal with many elements
- Consider reducing the number of complex shapes

### Images not uploading?
- Ensure your browser allows file uploads
- Try a different image format

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to fork, modify, and submit pull requests.

---

**Happy Presenting! 🎉**
