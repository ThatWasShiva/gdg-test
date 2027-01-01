// Header: top bar, menu and theme button
mount('header', `
<header><div class="w"><a class="logo" href="#home"><svg viewBox="0 0 28 18" fill="none" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M11 3 3 9" stroke="#ea4335"/><path d="m3 9 8 6" stroke="#4285f4"/><path d="m17 3 8 6" stroke="#34a853"/><path d="m25 9-8 6" stroke="#fbbc04"/></svg>GDG <small>on Campus SJCEM</small></a><nav></nav><button id="theme" aria-label="Switch theme">☾</button><a class="btn p" href="#join">Join Chapter</a></div></header>
`);

{ // braces keep these names private to this file
  // Menu items. Each name must match a section id
  const pages = ['home', 'about', 'team', 'events', 'join'];
  // Build one link per page, with a capital first letter
  $('nav').innerHTML = pages.map(p => `<a href="#${p}">${p[0].toUpperCase() + p.slice(1)}</a>`).join('');

  // Scroll spy: highlight the menu link of the section on screen
  function spy() {
    let c = 'home'; // current section
    // The last section whose top is in the upper 40% of the screen wins
    for (const p of pages)
      if ($('#' + p)?.getBoundingClientRect().top < innerHeight * .4) c = p;
    // At the very bottom of the page, always highlight "join"
    if (scrollY > 0 && innerHeight + scrollY >= document.body.scrollHeight - 4) c = 'join';
    // Mark the matching link and unmark the others
    $$('nav a').forEach(a => a.hash === '#' + c ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  addEventListener('scroll', spy, { passive: true }); // run on every scroll
  spy(); // run once on load

  // Theme button: switch between light and dark
  $('#theme').onclick = () => {
    const update = () => {
      const d = document.documentElement.dataset.t !== 'dark'; // true if switching to dark
      document.documentElement.dataset.t = d ? 'dark' : 'light';
      $('#theme').textContent = d ? '☀' : '☾';
    };
    // Crossfade if the browser supports it, otherwise switch at once
    document.startViewTransition ? document.startViewTransition(update) : update();
  };
  // Match the icon to the theme already applied by shared/theme.js
  setTheme(document.documentElement.dataset.t === 'dark' ? 'dark' : 'light');
  themeBtn.onclick = () => {
    const t = document.documentElement.dataset.t === 'dark' ? 'light' : 'dark';
    setTheme(t);
    try { localStorage.setItem('theme', t) } catch { } // safe when localStorage is blocked
    // Restart the squash animation on every click
    themeBtn.classList.remove('squash');
    void themeBtn.offsetWidth;
    themeBtn.classList.add('squash');
  };
}
