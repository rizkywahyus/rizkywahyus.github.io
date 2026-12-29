const STOP_EVENTS = ["wheel", "touchmove", "keydown"];

// Runs onStep with an eased 0..1 value on every frame, then onDone.
// Input from the visitor ends it early, so the page never fights their own scrolling.
// Scroll inside onStep with behavior "instant": the page's CSS smooth scrolling would
// animate every step again and make it stutter.
export function glide(duration, onStep, onDone = () => {}) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onStep(1);
    onDone();
    return;
  }

  let startTime = null;
  let frame = 0;

  const finish = () => {
    cancelAnimationFrame(frame);
    STOP_EVENTS.forEach((type) => window.removeEventListener(type, finish));
    onDone();
  };

  const step = (time) => {
    startTime ??= time;
    const progress = Math.min((time - startTime) / duration, 1);
    onStep((1 - Math.cos(Math.PI * progress)) / 2);
    if (progress < 1) frame = requestAnimationFrame(step);
    else finish();
  };

  STOP_EVENTS.forEach((type) => window.addEventListener(type, finish, { passive: true }));
  frame = requestAnimationFrame(step);
}
