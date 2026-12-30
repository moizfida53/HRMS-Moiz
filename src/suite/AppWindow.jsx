import SuiteScene from './SuiteScene';
import './scenes.css';

// The window that frames an application's sample screen, in the hero and in each app section.
export default function AppWindow({ app, sceneKey = app.id, children }) {
  const Icon = app.icon;
  return <div className="su-window">
    <div className="su-bar"><img src="/tmm-logo-dark.svg" alt="" /><b>{app.name}</b><small>Sample preview</small></div>
    <div className="su-body" key={sceneKey}>
      <h3><Icon size={16} /> {app.screen}</h3>
      <SuiteScene app={app} />
    </div>
    {children}
  </div>;
}
