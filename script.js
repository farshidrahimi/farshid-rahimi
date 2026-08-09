const root = document.documentElement;
let frame;

window.addEventListener('pointermove', (event) => {
  if (frame) cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    root.style.setProperty('--mx', `${event.clientX}px`);
    root.style.setProperty('--my', `${event.clientY}px`);
  });
});
