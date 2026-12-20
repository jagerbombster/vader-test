/* Installation and offline readiness; independent of the original lookup. */
(() => {
  'use strict';
  const button = document.getElementById('btnInstallApp');
  const status = document.getElementById('offlineReady');
  let installPrompt = null;
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function showInstall() {
    button.classList.toggle('hidden', standalone() || (!installPrompt && !ios));
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    showInstall();
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    button.classList.add('hidden');
  });
  button.addEventListener('click', async () => {
    if (installPrompt) {
      const prompt = installPrompt;
      installPrompt = null;
      showInstall();
      try { await prompt.prompt(); await prompt.userChoice; }
      catch { alert('Use your browser menu and select Install app or Add to Home Screen.'); }
    } else if (ios) {
      alert('In Safari, tap Share, then Add to Home Screen. Turn on Open as Web App if offered, then tap Add.');
    }
  });
  if (!window.isSecureContext || !('serviceWorker' in navigator)) {
    status.textContent = 'Offline setup requires a supported browser and HTTPS.';
    return;
  }
  showInstall();
  const sw = navigator.serviceWorker;
  const ready = () => {
    if (sw.controller) status.textContent = 'Offline ready.';
  };
  sw.addEventListener('controllerchange', ready);
  sw.register('./sw.js', {scope:'./'}).then(registration => {
    // The worker claims clients only after its entire precache succeeds.
    ready();
    if (registration.installing) {
      registration.installing.addEventListener('statechange', event => {
        if (event.target.state === 'redundant' && !sw.controller)
          status.textContent = 'Offline setup failed. Reconnect and reload.';
      });
    }
    return sw.ready;
  }).then(ready).catch(() => {
    status.textContent = 'Offline setup failed. Reconnect and reload.';
  });
  // Keep edits in browser storage; ask for best-effort eviction protection
  // when an installed app launches. No dependency on this optional API.
  if (standalone() && navigator.storage?.persist) {
    navigator.storage.persist().catch(() => {});
  }
})();
