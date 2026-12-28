// Helpers used by every section. Load first.
// Tells the CSS that JavaScript works, so fading is safe to apply
document.documentElement.classList.add('js');
// $ finds the first matching element
const $=s=>document.querySelector(s);
// $$ finds all matching elements, as a list
const $$=s=>[...document.querySelectorAll(s)];
// Replaces the empty slot in index.html with a section's HTML
function mount(name,html){$('#slot-'+name).outerHTML=html.trim()}
