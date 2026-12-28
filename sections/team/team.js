// Team: people rows and the click-to-open tree
mount('team', `
<section id="team"><div class="w"><div class="head fade"><h2>2026–27 Organizing Team</h2><p>Three organizers, five functional teams.</p></div>
<div class="fade"><h3 class="label">Faculty Coordinators</h3><div class="row" id="fac"></div></div>
<div class="fade"><h3 class="label">Student Organizers</h3><div class="row" id="orgs"></div></div>
<div class="fade"><h3 class="label">Five Functional Teams</h3><div class="teams"></div><div id="panel" aria-live="polite"><div></div></div></div></div></section>
`);

{ // braces keep these names private to this file
  // First letters of the first two words, shown inside the circles
  const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');
  // Card for a faculty coordinator or organizer (name, role)
  const person = (n, r) => `<div class="person"><div class="av">${initials(n)}</div><h4>${n}</h4><p>${r}</p></div>`;
  // Fill both rows using the names in team.data.js
  $('#fac').innerHTML = faculty.map(n => person(n, 'Faculty Coordinator, SJCEM')).join('');
  $('#orgs').innerHTML = organizers.map(n => person(n, 'Organizer, 2026–27')).join('');
  // One coloured button per team
  $('.teams').innerHTML = teams.map((t, i) => `<button class="team" data-i="${i}" aria-expanded="false" aria-controls="panel" style="--bgc:${t.bg};--fg:${t.fg};--bgd:${t.bgd}"><img src="assets/images/team-${t.name.toLowerCase()}.jpeg" alt=""><h4>${t.name}</h4></button>`).join('');
  // Card used inside the tree
  const node = (n, r) => `<div class="node"><div class="av">${initials(n)}</div><h4>${n}</h4><p>${r}</p></div>`;

  let open = null; // number of the team that is open, or null
  $$('.team').forEach(b => b.onclick = () => {
    const i = b.dataset.i, p = $('#panel');
    open = open === i ? null : i; // clicking the open team closes it
    // Tell screen readers and CSS which button is open
    $$('.team').forEach(x => x.setAttribute('aria-expanded', x.dataset.i === open));
    if (open === null) { // close the panel
      p.classList.remove('open');
      p.inert = true; // hidden content can't be focused
      return;
    }
    const t = teams[i];
    p.inert = false;
    // Build the tree: title, lead, connecting line, then members
    p.firstElementChild.innerHTML = `<div class="tree" style="--k:${t.k}"><h3>${t.name}: ${t.role}</h3><p>${t.about}</p>${node(t.lead, 'Team Lead')}<div class="stem"></div><div class="kids">${t.members.map(m => `<div class="kid">${node(m, 'Member')}</div>`).join('')}</div></div>`;
    p.classList.add('open'); // slide it open
    // Scroll to the buttons once the panel has started opening
    setTimeout(() => b.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  });
}
