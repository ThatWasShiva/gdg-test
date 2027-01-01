// Team: people rows and cards that expand to reveal details
mount('team', `
<section id="team"><div class="w"><div class="head fade"><h2>2026–27 Organizing Team</h2><p>Three organizers, five functional teams.</p></div>
<div class="fade"><h3 class="label">Faculty Coordinators</h3><div class="row" id="fac"></div></div>
<div class="fade"><h3 class="label">Student Organizers</h3><div class="row" id="orgs"></div></div>
<div class="fade"><h3 class="label">Five Functional Teams</h3><div class="teams"></div></div></div></section>
`);

{ // braces keep these names private to this file
  // First letters of the first two words, shown inside the circles
  const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');
  // Circle, name and role of one person
  const face = (n, r) => `<div class="av">${initials(n)}</div><h4>${n}</h4><p>${r}</p>`;
  // Card inside a tree
  const node = (n, r) => `<div class="node">${face(n, r)}</div>`;
  // Row of connected cards under a line
  const branch = (list, role) => `<div class="stem"></div><div class="kids">${list.map(m => `<div class="kid">${node(m, role)}</div>`).join('')}</div>`;

  // Faculty cards don't open
  $('#fac').innerHTML = faculty.map(n => `<div class="person">${face(n, 'Faculty Coordinator, SJCEM')}</div>`).join('');

  // Organizer cards: a clickable top, and a hidden body inside the same box
  $('#orgs').innerHTML = organizers.map((n, i) => {
    const info = organizerInfo[n]; // from team.data.js
    return `<div class="person box" style="view-transition-name:org${i}">
      <button class="top" aria-expanded="false">${face(n, 'Organizer, 2026–27')}</button>
      <div class="body" hidden><div class="tree" style="--k:${info.color}"><p>${info.about}</p>${branch(info.items, 'Looks after')}</div></div></div>`;
  }).join('');

  // Team cards: same idea
  $('.teams').innerHTML = teams.map((t, i) => `<div class="team box" style="--bgc:${t.bg};--fg:${t.fg};--bgd:${t.bgd};view-transition-name:team${i}">
      <button class="top" aria-expanded="false"><img src="assets/images/team-${t.name.toLowerCase()}.jpeg" alt=""><h4>${t.name}</h4></button>
      <div class="body" hidden><div class="tree" style="--k:${t.k}"><h3>${t.role}</h3><p>${t.about}</p>${node(t.lead, 'Team Lead')}${branch(t.members, 'Member')}</div></div></div>`).join('');

  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; // no animation if set

  // Opens one box at a time in each group
  $$('.box > .top').forEach(top => top.onclick = () => {
    const box = top.parentElement;
    const opening = !box.classList.contains('open');
    const update = () => {
      // Close every box in the same group, then open the clicked one
      [...box.parentElement.children].forEach(other => {
        const show = opening && other === box;
        other.classList.toggle('open', show);
        other.querySelector('.top').setAttribute('aria-expanded', show);
        other.querySelector('.body').hidden = !show;
      });
      if (opening) box.scrollIntoView({ block: 'start' });
    };
    // Animate the boxes moving, if the browser can
    !calm && document.startViewTransition ? document.startViewTransition(update) : update();
  });
}