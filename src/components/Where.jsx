import { isSample, owner } from '../content/owner.js';
import { Sample } from './Sample.jsx';

/* Address and GST number, for the footer and Contact. Nothing while owner.js
   is blank. */
export default function Where() {
  const at = owner.address || owner.city;
  if (!at && !owner.gst) return null;
  const sample = isSample('address') || isSample('city');
  return (
    <address className="where" {...(sample ? { 'data-nosnippet': '', 'data-agent-skip': '' } : {})}>
      {at}{sample ? <Sample>Sample address</Sample> : null}{owner.gst ? <span>GST {owner.gst}</span> : null}
    </address>
  );
}
