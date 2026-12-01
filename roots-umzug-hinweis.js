/*
 * Hinweis nach dem Umzug auf roots-intranet.app.
 *
 * Die alte Adresse pgoutzeris-stack.github.io leitet jede Seite hierher weiter
 * und haengt ?roots_umzug=1 an. roots-user-bridge.js laedt diese Datei nur dann,
 * und nur im obersten Fenster. Der Hinweis entfernt die Marke sofort wieder aus
 * der Adresse, damit ein neues Lesezeichen sauber ist.
 */
(function () {
  if (window.top !== window || document.getElementById('roots-umzug-hinweis')) return;

  const ADRESSE = 'https://roots-intranet.app';
  const ANZEIGE = 'roots-intranet.app';
  const MAC = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '');
  const IN_TAURI = typeof window.__TAURI_INTERNALS__ !== 'undefined' || window.__rootsWebkitUiFix === true;

  try {
    const url = new URL(location.href);
    if (url.searchParams.has('roots_umzug')) {
      url.searchParams.delete('roots_umzug');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    }
  } catch (_) { /* Adresse bleibt, Hinweis erscheint trotzdem */ }

  const css = `
    #roots-umzug-hinweis { position: fixed; inset: 0; z-index: 2147483000; display: flex;
      align-items: center; justify-content: center; padding: 16px;
      background: rgba(12, 20, 38, 0.38); font-family: 'Circular Std', system-ui, -apple-system, sans-serif; }
    #roots-umzug-hinweis .ru-karte { position: relative; width: 100%; max-width: 400px; background: #fff;
      color: #0c1426; border-radius: 16px; padding: 28px 24px 24px;
      box-shadow: 0 24px 60px rgba(12, 20, 38, 0.22), 0 2px 8px rgba(12, 20, 38, 0.08); }
    #roots-umzug-hinweis h2 { margin: 0 32px 16px 0; font-size: 19px; line-height: 1.3; font-weight: 600; }
    #roots-umzug-hinweis .ru-adresse { display: block; width: 100%; box-sizing: border-box; margin: 0 0 18px;
      padding: 12px 14px; border-radius: 10px; background: #eef3ff; color: #0c1426;
      font-size: 17px; font-weight: 600; letter-spacing: 0.01em; user-select: all; -webkit-user-select: all; }
    #roots-umzug-hinweis .ru-knoepfe { display: flex; gap: 10px; flex-wrap: wrap; }
    #roots-umzug-hinweis button.ru-knopf { flex: 1 1 140px; min-height: 42px; padding: 10px 14px; border: 0;
      border-radius: 999px; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }
    #roots-umzug-hinweis .ru-primaer { background: #206efb; color: #fff; }
    #roots-umzug-hinweis .ru-primaer:hover { background: #1a5fe0; }
    #roots-umzug-hinweis .ru-sekundaer { background: #eef3ff; color: #0c1426; }
    #roots-umzug-hinweis .ru-sekundaer:hover { background: #e2eaff; }
    #roots-umzug-hinweis .ru-zu { position: absolute; top: 14px; right: 14px; width: 32px; height: 32px;
      border: 0; border-radius: 999px; background: transparent; color: #5b6478; font-size: 22px;
      line-height: 1; cursor: pointer; }
    #roots-umzug-hinweis .ru-zu:hover { background: #f1f3f7; }
    #roots-umzug-hinweis button:focus-visible { outline: 2px solid #206efb; outline-offset: 2px; }
  `;

  function zeigen() {
    if (document.getElementById('roots-umzug-hinweis')) return;
    const stil = document.createElement('style');
    stil.textContent = css;
    document.head.appendChild(stil);

    const huelle = document.createElement('div');
    huelle.id = 'roots-umzug-hinweis';
    huelle.setAttribute('role', 'dialog');
    huelle.setAttribute('aria-modal', 'true');
    huelle.setAttribute('aria-labelledby', 'roots-umzug-titel');
    huelle.innerHTML = `
      <div class="ru-karte">
        <button type="button" class="ru-zu" aria-label="Schließen">&times;</button>
        <h2 id="roots-umzug-titel">Das Intranet hat eine neue Adresse</h2>
        <div class="ru-adresse">${ANZEIGE}</div>
        <div class="ru-knoepfe">
          <button type="button" class="ru-knopf ru-primaer" data-ru="kopieren">Adresse kopieren</button>
          ${IN_TAURI ? '' : '<button type="button" class="ru-knopf ru-sekundaer" data-ru="lesezeichen">Als Lesezeichen</button>'}
        </div>
      </div>`;
    document.body.appendChild(huelle);

    const schliessen = () => {
      huelle.remove();
      stil.remove();
      document.removeEventListener('keydown', taste, true);
    };
    const taste = (e) => { if (e.key === 'Escape') schliessen(); };
    document.addEventListener('keydown', taste, true);
    huelle.addEventListener('click', (e) => { if (e.target === huelle) schliessen(); });
    huelle.querySelector('.ru-zu').addEventListener('click', schliessen);

    const kopieren = huelle.querySelector('[data-ru="kopieren"]');
    kopieren.addEventListener('click', async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(ADRESSE); ok = true; } catch (_) {
        try {
          const feld = document.createElement('textarea');
          feld.value = ADRESSE;
          feld.setAttribute('readonly', '');
          feld.style.cssText = 'position:fixed;top:-1000px;opacity:0';
          document.body.appendChild(feld);
          feld.select();
          ok = document.execCommand('copy');
          feld.remove();
        } catch (_) { ok = false; }
      }
      kopieren.textContent = ok ? 'Kopiert' : 'Bitte von Hand markieren';
      setTimeout(() => { kopieren.textContent = 'Adresse kopieren'; }, 2500);
    });

    // Browser erlauben Seiten nicht, selbst ein Lesezeichen anzulegen.
    // Der Knopf nennt deshalb die Tastenkombination dafuer.
    const lesezeichen = huelle.querySelector('[data-ru="lesezeichen"]');
    if (lesezeichen) {
      lesezeichen.addEventListener('click', () => {
        lesezeichen.textContent = MAC ? '⌘ + D drücken' : 'Strg + D drücken';
      });
    }
    kopieren.focus();
  }

  if (document.body) zeigen();
  else document.addEventListener('DOMContentLoaded', zeigen, { once: true });
})();
