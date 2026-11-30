import {
  createContext,
  Dispatch,
  ReactNode,
  useContext,
  useReducer,
} from 'react';

export interface OverlayState {
  /** Monitor the camera is looking at, in the 3D view. */
  monitorId: string | null;
  /** Project displayed in the modal. Kept while the modal fades out. */
  projectName: string | null;
  isModalOpen: boolean;
}

type OverlayAction =
  | { type: 'focusMonitor'; monitorId: string }
  | { type: 'openProject'; projectName: string }
  | { type: 'closeProject' }
  | { type: 'resetCamera' };

const initialState: OverlayState = {
  monitorId: null,
  projectName: null,
  isModalOpen: false,
};

const reducer = (state: OverlayState, action: OverlayAction): OverlayState => {
  switch (action.type) {
    case 'focusMonitor':
      return { ...state, monitorId: action.monitorId };
    case 'openProject':
      return { ...state, projectName: action.projectName, isModalOpen: true };
    case 'closeProject':
      return { ...state, isModalOpen: false };
    case 'resetCamera':
      return { ...state, monitorId: null };
  }
};

const OverlayContext = createContext<{
  state: OverlayState;
  dispatch: Dispatch<OverlayAction>;
}>({ state: initialState, dispatch: () => undefined });

export const useOverlayContext = () => useContext(OverlayContext);

export const OverlayProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <OverlayContext.Provider value={{ state, dispatch }}>
      {children}
    </OverlayContext.Provider>
  );
};
