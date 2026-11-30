import { useEffect, useRef } from 'react';

import { useLandingContext } from '../hooks/useContext';

import Background from './background';
import Footer from './footer';
import Home from './home';
import Projects from './projects';
import './style.css';
import Title from './title';

const Landing = () => {
  const { state, dispatch } = useLandingContext();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (state.visible) ref.current?.scroll({ top: 0 });
  }, [state.visible]);

  const explore = () => dispatch({ type: 'hide' });

  return (
    <main
      id="landing"
      className={state.visible ? '' : 'hide'}
      inert={!state.visible}
      ref={ref}
    >
      <section className="landing__hero">
        <Background />
        <Title />
        <button className="button primary" onClick={explore}>
          Explorer
        </button>
      </section>
      <section className="landing__section">
        <Home />
      </section>
      <section className="landing__section">
        <Projects />
      </section>
      <section className="landing__section">
        <button className="button primary" onClick={explore}>
          Explorer
        </button>
      </section>
      <Footer />
    </main>
  );
};

export default Landing;
