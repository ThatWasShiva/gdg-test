// Hero: headline, photo, topic chips and particles
mount('hero', `
<section id="home" class="hero"><canvas aria-hidden="true"></canvas><div class="w two fade"><div><h1>Learn. Build.<br>Connect. Grow.</h1><p>Student-led developer community at St. John College of Engineering and Management focused on technology, hands-on learning, real projects, and peer collaboration.</p><div class="acts"><a class="btn p" href="#events">Explore Events</a><a class="btn" href="#team">Meet the Team</a></div><div class="count"><b>420</b>Active Community Members</div></div><img class="photo" src="assets/images/hero.jpg" alt="Students working together on laptops"></div></section>
<div class="chips" aria-hidden="true"></div>
`);

{ // braces keep these names private to this file
  // Topic chips: one coloured pill per topic, cycling through 4 colours
  //const chip = ["Gemini AI", "Firebase", "Google Cloud", "Android & Kotlin", "Flutter", "TensorFlow", "Open Source & GSoC", "Web & Chrome"]
  //.map((c, i) => `<span style="--k:${['#4285f4', '#fbbc04', '#34a853', '#ea4335'][i % 4]}">${c}</span>`).join('');
  // Two copies side by side make the scrolling strip loop without a gap
  //$('.chips').innerHTML = `<div>${chip}</div><div>${chip}</div>`;

  // ---- Background particles ----
  const cv = $('canvas'), x = cv.getContext('2d'); // canvas and its drawing tool
  const cols = ['#4285F4', '#EA4335', '#FBBC04', '#34A853']; // Google colours
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches; // user wants less motion
  let W, H, ps = [], m = { x: -999, y: -999 }; // width, height, particles, pointer (starts off screen)

  // Fit the canvas to the section and create the particles
  function size() {
    W = cv.clientWidth; H = cv.clientHeight;
    const r = Math.min(devicePixelRatio, 2); // keeps drawing sharp on phones
    cv.width = W * r; cv.height = H * r;
    x.setTransform(r, 0, 0, r, 0, 0);
    // Particle count depends on viewport area, denser across the whole page
    ps = Array.from({ length: Math.min(600, Math.max(220, W * H / 2000 | 0)) }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H, // position
      vx: 0, vy: 0,                           // push from the pointer
      up: .1 + Math.random() * .25,              // upward drift speed
      c: cols[i % 4],                          // colour
      r: 2 + Math.random() * 2.5                 // circle radius
    }));
    draw();
  }

  // Draw one frame
  function draw() {
    x.clearRect(0, 0, W, H); // erase the last frame
    x.globalAlpha = .55; // transparency
    for (const p of ps) {
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy) || 1; // distance to pointer
      if (d < 55) { // push away particles within 55px
        const f = (55 - d) / 55 * .2;
        p.vx += dx / d * f; p.vy += dy / d * f;
      }
      p.vx *= .92; p.vy *= .92; // slow the push down over time
      p.x += p.vx; p.y += p.vy - p.up; // move
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W } // left the top: restart at the bottom
      // Draw a filled circle
      x.fillStyle = p.c;
      x.beginPath();
      x.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      x.fill();
    }
  }

  size();
  addEventListener('resize', size); // rebuild when the window changes
  // Animation loop: draws across the whole page while motion is allowed
  (function loop() {
    if (!still) draw();
    requestAnimationFrame(loop);
  })();
  // Track the mouse or finger position inside the canvas
  addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect();
    m = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  // Forget the finger position once it is lifted
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') m = { x: -999, y: -999 } });
}
