(function () {
  function plattform() {
    var ua = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua)) return 'iOS';
    if (/Android/.test(ua)) return 'Android';
    return 'Desktop';
  }
  function track(ereignis, props) {
    if (typeof window.plausible === 'function') {
      window.plausible(ereignis, { props: props });
    }
  }
  window.addEventListener('beforeinstallprompt', function () {
    track('Install-Prompt', { Plattform: plattform() });
  });
  window.addEventListener('appinstalled', function () {
    track('PWA-installiert', { Plattform: plattform() });
  });
})();
