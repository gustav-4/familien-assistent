(async function () {
  const params    = new URLSearchParams(location.search);
  const sessionId = params.get('session_id');
  if (!sessionId) return;

  document.getElementById('landing').classList.add('hide');
  const successEl = document.getElementById('success');
  successEl.classList.add('show');

  try {
    const res  = await fetch('/.netlify/functions/lizenz?gift_session='
                             + encodeURIComponent(sessionId));
    const data = await res.json();
    document.getElementById('giftCode').textContent =
      data.code || 'Fehler – bitte Support kontaktieren: info@gustav-4.de';
  } catch (e) {
    document.getElementById('giftCode').textContent = 'Verbindungsfehler – bitte Seite neu laden';
  }
})();

document.getElementById('copyBtn').addEventListener('click', function () {
  const code = document.getElementById('giftCode').textContent;
  navigator.clipboard.writeText(code).then(function () {
    const btn = document.getElementById('copyBtn');
    btn.textContent = '\u2705 Kopiert!';
    setTimeout(function () { btn.textContent = '\uD83D\uDCCB Code kopieren'; }, 2500);
  });
});
