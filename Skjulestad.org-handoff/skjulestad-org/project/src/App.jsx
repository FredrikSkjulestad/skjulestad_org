const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "hue": 70,
  "bg": "#0b0b0c",
  "ambient": true,
  "orbIntensity": 1,
  "grain": true,
  "serif": "\"Instrument Serif\", serif"
}/*EDITMODE-END*/;

function App() {
  // Route persistence
  const [route, setRoute] = React.useState(() => {
    const h = window.location.hash.replace('#', '');
    if (['home','about','projects','files','newsletter'].includes(h)) return h;
    return localStorage.getItem('skju:route') || 'home';
  });

  React.useEffect(() => {
    localStorage.setItem('skju:route', route);
    window.location.hash = route;
    window.scrollTo(0, 0);
  }, [route]);

  React.useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace('#', '');
      if (['home','about','projects','files','newsletter'].includes(h) && h !== route) {
        setRoute(h);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [route]);

  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);

  // Apply tweaks as CSS variables
  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--bg', tweaks.bg);
    r.style.setProperty('--accent', `oklch(0.78 0.13 ${tweaks.hue})`);
    r.style.setProperty('--accent-soft', `oklch(0.78 0.13 ${tweaks.hue} / 0.15)`);
    r.style.setProperty('--ff-serif', tweaks.serif);
  }, [tweaks]);

  const Page = { home: Home, about: About, projects: Projects, files: Files, newsletter: Newsletter }[route];

  return (
    <>
      <Ambient enabled={tweaks.ambient} hue={tweaks.hue} intensity={tweaks.orbIntensity ?? 1} />
      {!tweaks.grain && <style>{`.grain{display:none}`}</style>}
      <div className="app">
        <Sidebar route={route} setRoute={setRoute} />
        <main className="main" data-screen-label={`${{home:'01',about:'02',projects:'03',files:'04',newsletter:'05'}[route]} ${route}`} key={route}>
          {Page ? <Page setRoute={setRoute} /> : null}
        </main>
      </div>
      <Tweaks state={tweaks} setState={setTweaks} />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
