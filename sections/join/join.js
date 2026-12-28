// Join: contact details and social buttons
mount('join', `
<section id="join" class="alt"><div class="w"><div class="join fade"><h2>Join the Community</h2><p>RSVP to upcoming sessions on our official GDG chapter page or reach the organizing team at <a class="mail" href="mailto:gdg.sjcem@gmail.com">gdg.sjcem@gmail.com</a>.</p><div class="count"><b>420</b>Active Members Joined</div><div class="acts" id="links" style="justify-content:center"></div></div></div></section>
`);

{ // braces keep these names private to this file
// One button per entry in join.data.js. The first is filled blue.
// An empty link gives a button with a "Link to be added" tooltip
$('#links').innerHTML=Object.entries(links).map(([n,u],i)=>`<a class="btn${i?'':' p'}" ${u?`href="${u}" target="_blank" rel="noopener"`:'title="Link to be added"'}>${n}</a>`).join('');
}
