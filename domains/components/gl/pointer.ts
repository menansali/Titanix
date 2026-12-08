// Pointer in [-1, 1], smoothed each frame. The canvas sits behind the page,
// so it listens on window instead of its own element.
export const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

let bound = false;
export function bindPointer() {
  if (bound || typeof window === 'undefined') return;
  bound = true;
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
}

export function stepPointer(dt: number) {
  const k = 1 - Math.exp(-dt * 3);
  pointer.x += (pointer.tx - pointer.x) * k;
  pointer.y += (pointer.ty - pointer.y) * k;
}
