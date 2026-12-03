(() => {
  "use strict";

  // Keep TikTok's visibility checks consistent while the window is in the background.
  Object.defineProperties(document, {
    hidden: { configurable: true, get: () => false },
    visibilityState: { configurable: true, get: () => "visible" },
    hasFocus: { configurable: true, writable: true, value: () => true },
  });

  window.addEventListener("visibilitychange", (event) => {
    event.stopImmediatePropagation();
  }, true);

  window.addEventListener("blur", (event) => {
    // Let focus changes inside the page reach their controls as usual.
    if (event.target === window) {
      event.stopImmediatePropagation();
    }
  }, true);
})();
