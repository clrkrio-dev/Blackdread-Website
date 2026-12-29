import { useRef } from 'react';
import Callouts from './Callouts.jsx';
import OptionsPanel from './OptionsPanel.jsx';
import ViewBar from './ViewBar.jsx';

export default function Stage(props) {
  const { canvasRef, cardRef, viewer, narrow, message, item, custom, details, detail, onDetail, view, spinning, onView, onSpin } = props;
  const optsRef = useRef(null);
  return (
    <main className="stage">
      <canvas id="c" ref={canvasRef} aria-label="3D view of BLACKDREAD clothing. Drag to rotate." />
      <div className="gridfx" />
      {[1, 2, 3, 4, 5].map(n => <i key={n} className={`br br${n}`} />)}
      <i className="redbar" />
      <div className="hint">{narrow ? 'SWIPE SIDEWAYS TO ROTATE' : 'DRAG TO ROTATE · SCROLL TO ZOOM'}</div>
      <Callouts
        viewer={viewer} details={details} detail={detail} narrow={narrow}
        canvasRef={canvasRef} optsRef={optsRef} cardRef={cardRef} onDetail={onDetail}
      />
      {message && <div id="msg" role="status">{message}</div>}
      <OptionsPanel
        ref={optsRef} item={item} color={props.color} hoodUp={props.hoodUp} custom={custom}
        onItem={props.onItem} onColor={props.onColor} onHood={props.onHood} onFile={props.onFile}
      />
      <ViewBar view={detail ? null : view} showPrint={custom || item !== 'short'} spinning={spinning} onView={onView} onSpin={onSpin} />
    </main>
  );
}
