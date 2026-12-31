// Scroll fade. Load last, after all sections exist.
{
  // Watches elements and adds the class "in" while they are on screen
  const io = new IntersectionObserver(
    es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)),
    { rootMargin: '-70px 0px -40px 0px' } // ignore strips at the top and bottom edges
  );
  // Watch everything marked with class="fade"
  $$('.fade').forEach(e => io.observe(e));
}
// If the address ends in #team (etc.), jump there now that it exists
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
