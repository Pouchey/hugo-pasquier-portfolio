import './style.css';

const UILoader = ({ progress = 0 }: { progress?: number }) => (
  <div className="ui__loader" role="status">
    <span className="ui__loader__spinner" />
    <p>Chargement de la scène {Math.round(progress)} %</p>
  </div>
);

export default UILoader;
