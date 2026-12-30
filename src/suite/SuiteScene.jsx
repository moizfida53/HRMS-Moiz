import { Check, QrCode } from 'lucide-react';

const stagger = (index) => ({ '--i': index });

function Hrms({ app }) {
  return <div className="sc-hrms">
    <div className="sc-kpis">{[['Employees', '50'], ['Present today', '46'], ['On leave', '3']].map(([label, value], i) => <div className="sc-card sc-in" style={stagger(i)} key={label}><small>{label}</small><b>{value}</b></div>)}</div>
    {app.parts.map((part, i) => <div className="sc-line sc-in" style={stagger(i + 2)} key={part}>
      <span>{part}</span><i className="sc-track"><i style={{ '--w': `${[92, 84, 68, 56, 76][i]}%` }} /></i><Check size={12} />
    </div>)}
  </div>;
}

function Pos() {
  const orders = [['#1042', 'Counter', '2 × Latte', 'Paid'], ['#1043', 'Online', 'Family box', 'Preparing'], ['#1044', 'Online', '3 × Wrap', 'New']];
  return <div className="sc-cols">{orders.map(([id, channel, item, status], i) => <div className="sc-card sc-ticket sc-in" style={stagger(i * 2)} key={id}>
    <small>{channel}</small><b>{id}</b><span>{item}</span><em>{status}</em>
  </div>)}</div>;
}

function Qr() {
  return <div className="sc-qr">
    <div className="sc-qr-code sc-in"><QrCode size={112} strokeWidth={1.3} /><i /></div>
    <div>{[['Karak tea', '0.350'], ['Chicken machboos', '2.750'], ['Date cake', '1.200'], ['Fresh lime', '0.900']].map(([item, price], i) => <div className="sc-line sc-line-split sc-in" style={stagger(i + 2)} key={item}><span>{item}</span><b>KD {price}</b></div>)}</div>
  </div>;
}

function Inventory() {
  return <div className="sc-stock">{[['Rice', 82], ['Oil', 64], ['Coffee', 18], ['Cups', 91], ['Milk', 47], ['Sugar', 73]].map(([item, level], i) => <div key={item} style={stagger(i)}>
    <i className={level < 25 ? 'is-low' : ''} style={{ height: `${level}%` }} /><small>{item}</small>
  </div>)}<span className="sc-reorder sc-in" style={stagger(7)}>Purchase order raised for Coffee</span></div>;
}

function Accounting() {
  return <div>
    {[['Sales revenue', '', '12,400'], ['Salaries', '8,150', ''], ['Stock purchases', '2,310', ''], ['Bank', '1,940', '']].map(([account, debit, credit], i) => <div className="sc-ledger sc-in" style={stagger(i)} key={account}><span>{account}</span><b>{debit || '—'}</b><b>{credit || '—'}</b></div>)}
    <div className="sc-ledger sc-total sc-in" style={stagger(5)}><span>Balanced</span><b>12,400</b><b>12,400</b></div>
    <span className="sc-stamp sc-stamp-small">XBRL</span>
  </div>;
}

function Capex() {
  return <div className="sc-flow">
    <div className="sc-card sc-in"><small>Request CX-018</small><b>New delivery van · KD 9,800</b></div>
    <div className="sc-steps">{['Requested', 'Dept. head', 'Finance', 'Approved'].map((step, i) => <div style={stagger(i)} key={step}><i><Check size={14} /></i><small>{step}</small></div>)}</div>
  </div>;
}

function Incident() {
  return <div className="sc-timeline">{[['09:12', 'Spill reported in warehouse', 'Medium'], ['09:15', 'Safety officer assigned', 'Assigned'], ['09:48', 'Area cleared and photographed', 'Action'], ['10:05', 'Report closed', 'Closed']].map(([time, text, status], i) => <div className="sc-in" style={stagger(i * 2)} key={time}><small>{time}</small><span>{text}</span><em>{status}</em></div>)}</div>;
}

function Permit() {
  return <div className="sc-permit">
    {['Area isolated', 'Gas test passed', 'PPE confirmed', 'Fire watch assigned'].map((item, i) => <div className="sc-line sc-check sc-in" style={stagger(i * 2)} key={item}><i><Check size={12} /></i><span>{item}</span></div>)}
    <span className="sc-stamp">PERMIT ISSUED</span>
  </div>;
}

function Telecom() {
  return <div className="sc-telecom">{[['Zain', 'KD 412.500', 74], ['Ooredoo', 'KD 286.000', 52], ['STC', 'KD 198.750', 38]].map(([carrier, total, share], i) => <div className="sc-card sc-in" style={stagger(i * 2)} key={carrier}>
    <b>{carrier}</b><i className="sc-track"><i style={{ '--w': `${share}%` }} /></i><span>{total}</span>
  </div>)}</div>;
}

const scenes = { hrms: Hrms, pos: Pos, qr: Qr, inventory: Inventory, accounting: Accounting, capex: Capex, incident: Incident, permit: Permit, telecom: Telecom };

export default function SuiteScene({ app }) {
  const Scene = scenes[app.id];
  return <Scene app={app} />;
}
