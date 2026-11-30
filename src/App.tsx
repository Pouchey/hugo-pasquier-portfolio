import { lazy, Suspense } from 'react';

import ErrorBoundary from '_components/error-boundary';
import UILoader from '_components/ui-loader';

import Landing from '_modules/landing/components';
import { LandingProvider } from '_modules/landing/hooks/useContext';
import ProjectModal from '_modules/overlay/components/modal';
import { OverlayProvider } from '_modules/overlay/hooks/useContext';
import Resume from '_modules/resume/components';
import { ResumeProvider } from '_modules/resume/hooks/useContext';
import UI from '_modules/ui/components';
import SceneError from '_modules/ui/components/scene-error';

const LazyScene = lazy(() => import('_modules/scene/components'));

const App = () => (
  <OverlayProvider>
    <LandingProvider>
      <ResumeProvider>
        <div id="app">
          <ErrorBoundary fallback={<SceneError />}>
            <Suspense fallback={<UILoader />}>
              <LazyScene />
            </Suspense>
          </ErrorBoundary>
          <Landing />
          <UI />
          <Resume />
          <ProjectModal />
        </div>
      </ResumeProvider>
    </LandingProvider>
  </OverlayProvider>
);

export default App;
