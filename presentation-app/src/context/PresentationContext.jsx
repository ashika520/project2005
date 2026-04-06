import React, { createContext, useReducer, useCallback, useEffect } from 'react';

export const PresentationContext = createContext();

const STORAGE_KEY = 'presentation-app-data';

// Initial state
const initialState = {
  slides: [
    {
      id: 'slide-1',
      name: 'Slide 1',
      elements: [],
      background: '#ffffff',
    },
  ],
  currentSlideId: 'slide-1',
  selectedElementId: null,
  activeSidebarTab: 'text',
  isPresentationMode: false,
  presentationSlideIndex: 0,
};

// Action types
export const ACTIONS = {
  // Slide actions
  ADD_SLIDE: 'ADD_SLIDE',
  DELETE_SLIDE: 'DELETE_SLIDE',
  SET_CURRENT_SLIDE: 'SET_CURRENT_SLIDE',
  
  // Element actions
  ADD_ELEMENT: 'ADD_ELEMENT',
  DELETE_ELEMENT: 'DELETE_ELEMENT',
  UPDATE_ELEMENT: 'UPDATE_ELEMENT',
  SELECT_ELEMENT: 'SELECT_ELEMENT',
  DESELECT_ELEMENT: 'DESELECT_ELEMENT',
  SET_SIDEBAR_TAB: 'SET_SIDEBAR_TAB',
  APPLY_THEME: 'APPLY_THEME',
  APPLY_LAYOUT: 'APPLY_LAYOUT',
  SET_PRESENTATION_MODE: 'SET_PRESENTATION_MODE',
  SET_PRESENTATION_SLIDE: 'SET_PRESENTATION_SLIDE',
  
  // Batch actions
  LOAD_PRESENTATION: 'LOAD_PRESENTATION',
};

// Reducer
function presentationReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_SLIDE: {
      const newSlide = {
        id: `slide-${Date.now()}`,
        name: `Slide ${state.slides.length + 1}`,
        elements: [],
        background: '#ffffff',
      };
      return {
        ...state,
        slides: [...state.slides, newSlide],
        currentSlideId: newSlide.id,
      };
    }

    case ACTIONS.DELETE_SLIDE: {
      const updatedSlides = state.slides.filter((s) => s.id !== action.payload);
      if (updatedSlides.length === 0) return state; // Keep at least one slide
      const newCurrentId =
        state.currentSlideId === action.payload
          ? updatedSlides[0].id
          : state.currentSlideId;
      return {
        ...state,
        slides: updatedSlides,
        currentSlideId: newCurrentId,
      };
    }

    case ACTIONS.SET_CURRENT_SLIDE:
      return {
        ...state,
        currentSlideId: action.payload,
        selectedElementId: null,
      };

    case ACTIONS.ADD_ELEMENT: {
      const slides = state.slides.map((slide) => {
        if (slide.id === state.currentSlideId) {
          return {
            ...slide,
            elements: [...slide.elements, action.payload],
          };
        }
        return slide;
      });
      return {
        ...state,
        slides,
        selectedElementId: action.payload.id,
      };
    }

    case ACTIONS.DELETE_ELEMENT: {
      const slides = state.slides.map((slide) => {
        if (slide.id === state.currentSlideId) {
          return {
            ...slide,
            elements: slide.elements.filter((e) => e.id !== action.payload),
          };
        }
        return slide;
      });
      return {
        ...state,
        slides,
        selectedElementId: null,
      };
    }

    case ACTIONS.UPDATE_ELEMENT: {
      const slides = state.slides.map((slide) => {
        if (slide.id === state.currentSlideId) {
          return {
            ...slide,
            elements: slide.elements.map((e) =>
              e.id === action.payload.id ? { ...e, ...action.payload } : e
            ),
          };
        }
        return slide;
      });
      return { ...state, slides };
    }

    case ACTIONS.SELECT_ELEMENT:
      return {
        ...state,
        selectedElementId: action.payload,
      };

    case ACTIONS.DESELECT_ELEMENT:
      return {
        ...state,
        selectedElementId: null,
      };

    case ACTIONS.SET_SIDEBAR_TAB:
      return {
        ...state,
        activeSidebarTab: action.payload,
      };

    case ACTIONS.APPLY_THEME: {
      const slides = state.slides.map((slide) => {
        if (slide.id === state.currentSlideId) {
          return {
            ...slide,
            background: action.payload.background,
          };
        }
        return slide;
      });
      return {
        ...state,
        slides,
      };
    }

    case ACTIONS.APPLY_LAYOUT: {
      const slides = state.slides.map((slide) => {
        if (slide.id === state.currentSlideId) {
          return {
            ...slide,
            elements: action.payload.elements,
          };
        }
        return slide;
      });
      return {
        ...state,
        slides,
      };
    }

    case ACTIONS.SET_PRESENTATION_MODE:
      return {
        ...state,
        isPresentationMode: action.payload,
        presentationSlideIndex: 0,
      };

    case ACTIONS.SET_PRESENTATION_SLIDE:
      return {
        ...state,
        presentationSlideIndex: action.payload,
      };

    case ACTIONS.LOAD_PRESENTATION:
      return action.payload;

    default:
      return state;
  }
}

// Provider component
export function PresentationProvider({ children }) {
  const [state, dispatch] = useReducer(presentationReducer, initialState, (initial) => {
    // Load from localStorage on init
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initial;
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
      return initial;
    }
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }, [state]);

  // Helper functions
  const getCurrentSlide = useCallback(() => {
    return state.slides.find((s) => s.id === state.currentSlideId);
  }, [state.slides, state.currentSlideId]);

  const addSlide = useCallback(() => {
    dispatch({ type: ACTIONS.ADD_SLIDE });
  }, []);

  const deleteSlide = useCallback((slideId) => {
    dispatch({ type: ACTIONS.DELETE_SLIDE, payload: slideId });
  }, []);

  const setCurrentSlide = useCallback((slideId) => {
    dispatch({ type: ACTIONS.SET_CURRENT_SLIDE, payload: slideId });
  }, []);

  const addElement = useCallback((element) => {
    dispatch({ type: ACTIONS.ADD_ELEMENT, payload: element });
  }, []);

  const deleteElement = useCallback((elementId) => {
    dispatch({ type: ACTIONS.DELETE_ELEMENT, payload: elementId });
  }, []);

  const updateElement = useCallback((elementId, updates) => {
    dispatch({ type: ACTIONS.UPDATE_ELEMENT, payload: { id: elementId, ...updates } });
  }, []);

  const selectElement = useCallback((elementId) => {
    dispatch({ type: ACTIONS.SELECT_ELEMENT, payload: elementId });
  }, []);

  const deselectElement = useCallback(() => {
    dispatch({ type: ACTIONS.DESELECT_ELEMENT });
  }, []);

  const setSidebarTab = useCallback((tab) => {
    dispatch({ type: ACTIONS.SET_SIDEBAR_TAB, payload: tab });
  }, []);

  const applyTheme = useCallback((theme) => {
    dispatch({ type: ACTIONS.APPLY_THEME, payload: theme });
  }, []);

  const applyLayout = useCallback((layout) => {
    dispatch({ type: ACTIONS.APPLY_LAYOUT, payload: layout });
  }, []);

  const setPresentationMode = useCallback((isPresenting) => {
    dispatch({ type: ACTIONS.SET_PRESENTATION_MODE, payload: isPresenting });
  }, []);

  const setPresentationSlide = useCallback((index) => {
    dispatch({ type: ACTIONS.SET_PRESENTATION_SLIDE, payload: index });
  }, []);

  const value = {
    state,
    dispatch,
    getCurrentSlide,
    addSlide,
    deleteSlide,
    setCurrentSlide,
    addElement,
    deleteElement,
    updateElement,
    selectElement,
    deselectElement,
    setSidebarTab,
    applyTheme,
    applyLayout,
    setPresentationMode,
    setPresentationSlide,
  };

  return (
    <PresentationContext.Provider value={value}>
      {children}
    </PresentationContext.Provider>
  );
}
