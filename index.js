(function () {
  let cursorInitialized = false;

  function initCursorTail() {
    if (cursorInitialized) return; // avoid double init
    cursorInitialized = true;

    const tail = document.getElementById('pd-cursor-tail');
    if (!tail) {
      console.warn('pd-cursor-tail not found');
      return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let tailX = 0;
    let tailY = 0;

    const speed = 0.2;
    const offset = 12; // half of width / height of the tail

    document.addEventListener('mousemove', function (event) {
      mouseX = event.clientX;
      mouseY = event.clientY;
    });

    function animate() {
      tailX += (mouseX - tailX) * speed;
      tailY += (mouseY - tailY) * speed;

      tail.style.transform =
        'translate(' + (tailX - offset) + 'px, ' + (tailY - offset) + 'px)';

      requestAnimationFrame(animate);
    }

    animate();
  }

  // Fire on normal page load
  document.addEventListener('DOMContentLoaded', initCursorTail);

  // Fire again when coming back via browser back/forward cache
  window.addEventListener('pageshow', function (event) {
    // Some browsers will re-run scripts anyway but this makes it safe in all cases
    cursorInitialized = false;
    initCursorTail();
  });
})();
