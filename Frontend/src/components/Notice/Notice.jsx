import { FREE_SHIP } from '../../data/site';
import { peso } from '../../utils/format';
import './Notice.css';

export default function Notice() {
  return (
    <div className="notice">
      <div className="wrap">
        <p className="mono">
          Drop 01 is live / Free shipping over {peso(FREE_SHIP)}
        </p>
      </div>
    </div>
  );
}
