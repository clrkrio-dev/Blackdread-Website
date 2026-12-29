import { SPECS } from '../../data/site';
import ProductViewer from '../ProductViewer/ProductViewer';
import './Details.css';

export default function Details() {
  return (
    <section className="sec details" id="details">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h-xl fuzz">Details</h2>
        </div>
        <div style={{ marginTop: '1.5rem' }}>
          <ProductViewer />
        </div>
        <div className="specs">
          {SPECS.map((spec) => (
            <div className="spec" key={spec.word}>
              <p className="spec-word">
                {spec.word}
                {spec.unit && <small>{spec.unit}</small>}
              </p>
              <p>{spec.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
