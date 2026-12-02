import { useEffect, useRef, useState } from 'react';
import { useAuth } from './auth.jsx';
import Placeholder from './pages/Placeholder.jsx';
import Privacy from './pages/Privacy.jsx';
import SignIn from './pages/SignIn.jsx';
import Reporting, { TABS } from './pages/Reporting.jsx';
import Shell, { Icon } from './Shell.jsx';

// The site's sections, in the order the navigation lists them. `ready` is false while a page is not built.
export const SECTIONS = [
  { id: 'home', name: 'Home', icon: 'home', ready: false },
  { id: 'reporting', name: 'Reporting', icon: 'chart', ready: true, title: 'Member Insights' },
  { id: 'events', name: 'Event Management', icon: 'calendar', ready: false },
  { id: 'speakers', name: 'Speaker Management', icon: 'mic', ready: false },
  { id: 'contact', name: 'Contact Us', icon: 'mail', ready: false },
];

// The privacy policy is a page of its own: linked from every footer, not listed in the navigation, and open to
// anyone, signed in or not.
const PRIVACY = { id: 'privacy', name: 'Privacy policy' };

// Where the address points: '#events' is a section, '#where' is a tab of Reporting (so older links still work).
function routeFromAddress() {
  const id = window.location.hash.slice(1);
  if (TABS.some(([tab]) => tab === id)) return { section: 'reporting', tab: id };
  if (SECTIONS.some((s) => s.id === id) || id === PRIVACY.id) return { section: id, tab: TABS[0][0] };
  return { section: 'home', tab: TABS[0][0] };
}

const MODES = [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']];
// Colour themes, in the order of the colour wheel: the name, and the lead colour shown on its button.
const ACCENTS = [
  ['blue', 'Blue', '#3565c9'], ['azure', 'Azure', '#0079b3'], ['cyan', 'Cyan', '#0389a0'], ['teal', 'Teal', '#00909a'],
  ['emerald', 'Emerald', '#078661'], ['green', 'Green', '#2e8552'], ['olive', 'Olive', '#6c7b06'], ['amber', 'Amber', '#9a7403'],
  ['orange', 'Orange', '#ab5806'], ['coral', 'Coral', '#cb4a2a'], ['crimson', 'Crimson', '#b23a52'], ['rose', 'Rose', '#bb3a6d'],
  ['magenta', 'Magenta', '#ae4090'], ['orchid', 'Orchid', '#a552b7'], ['purple', 'Purple', '#8951bf'], ['violet', 'Violet', '#6b4fc0'],
  ['indigo', 'Indigo', '#5863d3'],
];

function saved(key, allowed, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch { return fallback; }
}

// The settings gear in the top bar. Its panel holds the appearance choices: light or dark, and one of five
// colour themes. Both are remembered on this computer, and applied whether or not the panel is open.
function Settings() {
  const { user, signOut } = useAuth();
  const [mode, setMode] = useState(() => saved('wf-theme', MODES.map((m) => m[0]), 'auto'));
  const [accent, setAccent] = useState(() => saved('wf-accent', ACCENTS.map((a) => a[0]), 'blue'));
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', mode);
    if (accent === 'blue') root.removeAttribute('data-accent'); else root.setAttribute('data-accent', accent);
    try {
      window.localStorage.setItem('wf-theme', mode);
      window.localStorage.setItem('wf-accent', accent);
    } catch { /* not saved */ }
  }, [mode, accent]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    const onDown = (event) => { if (box.current && !box.current.contains(event.target)) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); };
  }, [open]);

  return (
    <div className="wf-settings" ref={box}>
      <button type="button" className="wf-gear" aria-label="Settings" title="Settings" aria-haspopup="dialog" aria-expanded={open}
        onClick={() => setOpen(!open)}><Icon name="gear" /></button>
      {open && (
        <div className="wf-settings-panel" role="dialog" aria-label="Settings">
          <div className="wf-settings-head">Settings</div>
          {user && (
            <div className="wf-account">
              <div className="wf-account-who">
                <span className="wf-account-email">{user.email}</span>
                <span className="wf-account-role">{user.role === 'admin' ? 'Administrator' : 'Board member'}</span>
              </div>
              <button type="button" className="wf-signout" onClick={signOut}>Sign out</button>
            </div>
          )}
          <div className="wf-settings-label" id="wf-set-mode">Appearance</div>
          <div className="wf-seg wf-seg-fill" role="group" aria-labelledby="wf-set-mode">
            {MODES.map(([id, name]) => (
              <button key={id} type="button" className="wf-seg-btn" aria-pressed={mode === id} onClick={() => setMode(id)}>{name}</button>
            ))}
          </div>
          <div className="wf-settings-label" id="wf-set-colour">Colour theme</div>
          <div className="wf-swatches" role="radiogroup" aria-labelledby="wf-set-colour">
            {ACCENTS.map(([id, name, light]) => (
              <button key={id} type="button" role="radio" aria-checked={accent === id} aria-label={`${name} colour theme`} title={name}
                className="wf-swatch-btn" style={{ background: light }} onClick={() => setAccent(id)} />
            ))}
          </div>
          <div className="wf-settings-note">{ACCENTS.find((a) => a[0] === accent)[1]}, {MODES.find((m) => m[0] === mode)[1].toLowerCase()}. Saved on this computer.</div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(routeFromAddress);
  useEffect(() => {
    const onHash = () => setRoute(routeFromAddress());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const section = SECTIONS.find((s) => s.id === route.section) || PRIVACY;
  const title = section.title || section.name;
  useEffect(() => { document.title = `${title} · ISACA West Florida`; }, [title]);
  // A new section starts at its top, wherever the last one was scrolled to.
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelectorAll('.wf-main, .wf-content').forEach((el) => { el.scrollTop = 0; });
  }, [section.id]);
  const setTab = (id) => { window.location.hash = id; };
  const { status } = useAuth();
  if (status === 'checking') return <div className="wf-shell" aria-busy="true" />;
  if (status === 'out') {
    return section === PRIVACY ? <div className="wf-shell wf-signin wf-signin-page"><main className="wf-signin-doc"><Privacy standalone /></main></div> : <SignIn />;
  }

  return (
    <Shell sections={SECTIONS} current={section.id} title={title} tools={<Settings />}>
      {section === PRIVACY ? <Privacy /> : section.id === 'reporting'
        ? <Reporting tab={route.tab} setTab={setTab} />
        : <Placeholder name={section.name} icon={<Icon name={section.icon} size={30} />} />}
    </Shell>
  );
}
