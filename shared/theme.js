// Apply the saved or system theme before the page paints (no inline script for CSP)
{
  let t;
  try{t=localStorage.getItem('theme')}catch{} // safe when localStorage is blocked
  if(t!=='light'&&t!=='dark')
    t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
  document.documentElement.dataset.t=t;
}
