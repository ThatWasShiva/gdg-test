// Impact: three highlight cards
// mount() puts this HTML into the slot in index.html
mount('impact', `
<section id="impact"><div class="w"><div class="head fade"><h2>Community Impact</h2><p>Selected work and highlights</p></div><div class="grid three">
<article class="card fade"><div class="pad"><div class="meta">Workshop series</div><h3>Build with AI Study Jam</h3><p>Student teams prototyped campus utility tools using Gemini API and Firebase in a guided weekend sprint.</p></div></article>
<article class="card fade"><div class="pad"><div class="meta">Open source</div><h3>SJCEM Campus Starter Kit</h3><p>A maintainable open-source repository maintained by CodeCraft for students learning Git and Next.js.</p></div></article>
<article class="card fade"><div class="pad"><div class="meta">Mobile track</div><h3>Android Compose Camp</h3><p>Peer-led Kotlin and Jetpack Compose sessions taking first-time mobile builders from setup to working apps.</p></div></article></div></div></section>
`);
