// turns on sw.js: the pages a student opened stay on the device and open also without a connection
if ('serviceWorker' in navigator) addEventListener('load', () => setTimeout(() => {
  navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready).then(r => {
    const used = performance.getEntriesByType('resource').map(x => x.name).filter(x => x.startsWith(location.origin + '/v/'));
    r.active.postMessage({ keep: [location.pathname, ...new Set(used)] });
  }).catch(() => {});
}, 800));
