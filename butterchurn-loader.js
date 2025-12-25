// Butterchurn/AVS loader for nostr-webamp-player
// Loads Milkdrop visualization support
(function() {
  console.log('[AVS] Initializing Butterchurn...');

  // Promise-based loaders for async resources
  let butterchurnResolve, presetsResolve;
  const butterchurnPromise = new Promise(r => butterchurnResolve = r);
  const presetsPromise = new Promise(r => presetsResolve = r);

  // Load Butterchurn library from CDN
  const butterchurnScript = document.createElement('script');
  butterchurnScript.src = 'https://unpkg.com/butterchurn@2.6.7/lib/butterchurn.min.js';
  butterchurnScript.onload = () => {
    console.log('[AVS] Butterchurn library loaded');
    butterchurnResolve(window.butterchurn);
  };
  document.head.appendChild(butterchurnScript);

  // Load Butterchurn presets from CDN
  const presetsScript = document.createElement('script');
  presetsScript.src = 'https://unpkg.com/butterchurn-presets@2.4.7/lib/butterchurnPresets.min.js';
  presetsScript.onload = () => {
    const allPresets = window.butterchurnPresets.getPresets();
    const presets = Object.keys(allPresets).map(name => ({
      name: name,
      butterchurnPresetObject: allPresets[name]
    }));
    console.log('[AVS] Loaded', presets.length, 'visualization presets');
    presetsResolve(presets);
  };
  document.head.appendChild(presetsScript);

  // Set global butterchurn options (picked up by patched bundle)
  window.__butterchurnOptions = {
    butterchurnOpen: true,  // Start with visualizer window open
    importButterchurn: () => butterchurnPromise,
    getPresets: () => presetsPromise
  };

  console.log('[AVS] Butterchurn options ready');
})();
