import { PresentationProvider, PresentationContext } from './context/PresentationContext';
import Toolbar from './components/Toolbar/Toolbar';
import Sidebar from './components/Sidebar/Sidebar';
import Canvas from './components/Canvas/Canvas';
import SlideList from './components/SlideList/SlideList';
import PresentationMode from './components/PresentationMode/PresentationMode';
import { useContext } from 'react';
import './App.css';

function AppContent() {
  const { state } = useContext(PresentationContext);

  if (state.isPresentationMode) {
    return <PresentationMode />;
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-purple-50">
      {/* Toolbar */}
      <Toolbar />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Canvas */}
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-200 bg-opacity-40">
          <Canvas />
          
          {/* Slide List */}
          <SlideList />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <PresentationProvider>
      <AppContent />
    </PresentationProvider>
  );
}

export default App;
