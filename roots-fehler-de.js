// Deutsche Fehlermeldungen fuer alle ROOTS-Tools.
// Supabase (Auth, PostgREST, Storage, Edge Functions) und der Browser liefern
// englische Meldungen. Diese Datei uebersetzt sie an einer Stelle:
//   - window.rootsFehlerDe(fehlerOderText) fuer gezielten Einsatz im Code
//   - alert() und confirm() werden uebersetzt
//   - sichtbarer Text, der genau einer bekannten Meldung entspricht, wird im
//     DOM ersetzt (Toasts, Fehlerzeilen in Formularen)
// Wird von roots-user-bridge.js geladen, also in jedem Tool aktiv.
(function () {
  if (window.rootsFehlerDe) return;

  // Reihenfolge: genaue Treffer zuerst, dann Muster.
  const GENAU = {
    'unable to validate email address: invalid format': 'Bitte gib eine gültige E-Mail-Adresse ein.',
    'invalid login credentials': 'E-Mail oder Passwort ist falsch.',
    'email not confirmed': 'Die E-Mail-Adresse ist noch nicht bestätigt.',
    'user not found': 'Zu dieser E-Mail-Adresse gibt es kein Konto.',
    'user already registered': 'Zu dieser E-Mail-Adresse gibt es bereits ein Konto.',
    'a user with this email address has already been registered': 'Zu dieser E-Mail-Adresse gibt es bereits ein Konto.',
    'email address already registered by another user': 'Diese E-Mail-Adresse wird bereits verwendet.',
    'signups not allowed for this instance': 'Selbstregistrierung ist nicht möglich. Bitte Zugang anfragen.',
    'signup is disabled': 'Selbstregistrierung ist nicht möglich. Bitte Zugang anfragen.',
    'email signups are disabled': 'Selbstregistrierung ist nicht möglich. Bitte Zugang anfragen.',
    'password should be at least 6 characters': 'Das Passwort muss mindestens 6 Zeichen haben.',
    'password should be at least 6 characters.': 'Das Passwort muss mindestens 6 Zeichen haben.',
    'new password should be different from the old password.': 'Das neue Passwort muss sich vom alten unterscheiden.',
    'new password should be different from the old password': 'Das neue Passwort muss sich vom alten unterscheiden.',
    'password is known to be weak and easy to guess, please choose a different one.': 'Dieses Passwort ist zu leicht zu erraten. Bitte ein anderes wählen.',
    'auth session missing!': 'Du bist nicht mehr angemeldet. Bitte neu anmelden.',
    'auth session missing': 'Du bist nicht mehr angemeldet. Bitte neu anmelden.',
    'invalid refresh token: refresh token not found': 'Deine Sitzung ist abgelaufen. Bitte neu anmelden.',
    'invalid refresh token: already used': 'Deine Sitzung ist abgelaufen. Bitte neu anmelden.',
    'refresh token not found': 'Deine Sitzung ist abgelaufen. Bitte neu anmelden.',
    'jwt expired': 'Deine Sitzung ist abgelaufen. Bitte neu anmelden.',
    'invalid jwt': 'Deine Sitzung ist ungültig. Bitte neu anmelden.',
    'invalid api key': 'Verbindung zur Datenbank fehlgeschlagen (ungültiger Schlüssel).',
    'no api key found in request': 'Verbindung zur Datenbank fehlgeschlagen (Schlüssel fehlt).',
    'email link is invalid or has expired': 'Der Link ist ungültig oder abgelaufen. Bitte einen neuen anfordern.',
    'token has expired or is invalid': 'Der Link oder Code ist ungültig oder abgelaufen. Bitte neu anfordern.',
    'otp has expired': 'Der Code ist abgelaufen. Bitte einen neuen anfordern.',
    'email rate limit exceeded': 'Zu viele E-Mails in kurzer Zeit. Bitte etwas später erneut versuchen.',
    'too many requests': 'Zu viele Anfragen. Bitte kurz warten und erneut versuchen.',
    'request rate limit reached': 'Zu viele Anfragen. Bitte kurz warten und erneut versuchen.',
    'anonymous sign-ins are disabled': 'Anmeldung ohne Konto ist nicht möglich.',
    'user is banned': 'Dieses Konto ist gesperrt.',
    'failed to fetch': 'Keine Verbindung zum Server. Bitte Internetverbindung prüfen.',
    'typeerror: failed to fetch': 'Keine Verbindung zum Server. Bitte Internetverbindung prüfen.',
    'load failed': 'Keine Verbindung zum Server. Bitte Internetverbindung prüfen.',
    'typeerror: load failed': 'Keine Verbindung zum Server. Bitte Internetverbindung prüfen.',
    'networkerror when attempting to fetch resource.': 'Keine Verbindung zum Server. Bitte Internetverbindung prüfen.',
    'network request failed': 'Keine Verbindung zum Server. Bitte Internetverbindung prüfen.',
    'the object exceeded the maximum allowed size': 'Die Datei ist zu groß.',
    'payload too large': 'Die Datei ist zu groß.',
    'the resource already exists': 'Eine Datei mit diesem Namen gibt es bereits.',
    'object not found': 'Datei nicht gefunden.',
    'bucket not found': 'Speicherort nicht gefunden.',
    'invalid key': 'Ungültiger Dateiname.',
    'mime type not supported': 'Dieser Dateityp wird nicht unterstützt.',
    'edge function returned a non-2xx status code': 'Der Server hat einen Fehler gemeldet. Bitte erneut versuchen.',
    'failed to send a request to the edge function': 'Der Server ist gerade nicht erreichbar. Bitte erneut versuchen.',
    'internal server error': 'Interner Serverfehler. Bitte erneut versuchen.',
    'service unavailable': 'Der Dienst ist gerade nicht erreichbar. Bitte später erneut versuchen.',
    'gateway timeout': 'Der Server antwortet nicht rechtzeitig. Bitte erneut versuchen.',
    'unauthorized': 'Keine Berechtigung. Bitte neu anmelden.',
    'forbidden': 'Dafür fehlt dir die Berechtigung.',
    'not found': 'Nicht gefunden.',
    'permission denied': 'Dafür fehlt dir die Berechtigung.',
  };

  const MUSTER = [
    [/tainted canvases may not be exported/i,
      () => 'Dieses Bild lässt sich nicht bearbeiten. Bitte als Datei neu hochladen.'],
    [/^failed to execute '[^']+' on '[^']+': (.+)$/i, m => uebersetze(m[1]) !== m[1] ? uebersetze(m[1]) : 'Aktion im Browser fehlgeschlagen. Bitte Seite neu laden.'],
    [/^the operation is insecure\.?$/i, () => 'Dieses Bild lässt sich nicht bearbeiten. Bitte als Datei neu hochladen.'],
    [/^the operation was aborted\.?$/i, () => 'Vorgang abgebrochen.'],
    [/^the user aborted a request\.?$/i, () => 'Vorgang abgebrochen.'],
    [/^quotaexceedederror|exceeded the quota/i, () => 'Speicher im Browser ist voll. Bitte Seite neu laden.'],
    [/^the string did not match the expected pattern\.?$/i, () => 'Ungültige Eingabe. Bitte Format prüfen.'],
    [/^unexpected token .* in json|^unexpected end of json input|is not valid json/i, () => 'Antwort des Servers ist fehlerhaft. Bitte erneut versuchen.'],
    [/^cannot read propert(?:y|ies) of (?:null|undefined)/i, () => 'Interner Fehler. Bitte Seite neu laden.'],
    [/^(?:\w+ )?is not a function$|is not defined$/i, () => 'Interner Fehler. Bitte Seite neu laden.'],
    [/^for security purposes, you can only request this (?:once every|after) (\d+) seconds?\.?$/i,
      m => `Aus Sicherheitsgründen bitte ${m[1]} Sekunden warten und dann erneut versuchen.`],
    [/^email address "?([^"]+)"? is invalid$/i, () => 'Bitte gib eine gültige E-Mail-Adresse ein.'],
    [/^password should be at least (\d+) characters?\.?$/i, m => `Das Passwort muss mindestens ${m[1]} Zeichen haben.`],
    [/^password should contain at least one character of each/i,
      () => 'Das Passwort braucht Klein- und Großbuchstaben, Ziffern und Sonderzeichen.'],
    [/^new row violates row-level security policy/i, () => 'Speichern nicht erlaubt: Dafür fehlt dir die Berechtigung.'],
    [/^permission denied for (?:table|schema|function|sequence|relation) /i, () => 'Dafür fehlt dir die Berechtigung.'],
    [/^duplicate key value violates unique constraint/i, () => 'Dieser Eintrag existiert bereits.'],
    [/^insert or update on table .* violates foreign key constraint/i, () => 'Verknüpfter Eintrag fehlt. Bitte Seite neu laden.'],
    [/^update or delete on table .* violates foreign key constraint/i, () => 'Löschen nicht möglich: Der Eintrag wird noch verwendet.'],
    [/^null value in column "([^"]+)".* violates not-null constraint/i, m => `Pflichtfeld fehlt (${m[1]}).`],
    [/violates check constraint/i, () => 'Ungültiger Wert. Bitte Eingabe prüfen.'],
    [/^value too long for type/i, () => 'Die Eingabe ist zu lang.'],
    [/^invalid input syntax for type (\w+)/i, () => 'Ungültige Eingabe. Bitte Format prüfen.'],
    [/^could not find the '([^']+)' column of '([^']+)' in the schema cache$/i,
      () => 'Datenbankfeld fehlt. Bitte Seite neu laden oder Admin informieren.'],
    [/^could not find the (?:table|function) .* in the schema cache/i,
      () => 'Datenbankobjekt fehlt. Bitte Seite neu laden oder Admin informieren.'],
    [/^canceling statement due to statement timeout$/i, () => 'Die Abfrage hat zu lange gedauert. Bitte erneut versuchen.'],
    [/^json object requested, multiple \(or no\) rows returned$/i, () => 'Eintrag nicht gefunden.'],
    [/^cannot coerce the result to a single json object$/i, () => 'Eintrag nicht gefunden.'],
    [/^request (?:timed out|timeout)/i, () => 'Zeitüberschreitung. Bitte erneut versuchen.'],
    [/^(?:typeerror: )?networkerror/i, () => 'Keine Verbindung zum Server. Bitte Internetverbindung prüfen.'],
  ];

  function uebersetze(text) {
    if (text == null) return text;
    const roh = String(text);
    const symbol = (roh.trim().match(/^[^\p{L}\p{N}"'(]+/u) || [''])[0];
    const kern = roh.trim().slice(symbol.length);
    if (!kern || kern.length > 300) return roh;
    // Praefixe wie "Fehler: ..." oder "Speichern fehlgeschlagen: ..." erhalten
    const teile = kern.match(/^(.*?:\s+)?(.+)$/s);
    const kandidaten = [[ '', kern ]];
    if (teile && teile[1] && !/^https?:/i.test(teile[1])) kandidaten.push([teile[1], teile[2]]);
    for (const [vor, rest] of kandidaten) {
      const g = GENAU[rest.toLowerCase()];
      if (g) return symbol + vor + g;
      for (const [re, fn] of MUSTER) {
        const m = rest.match(re);
        if (m) return symbol + vor + fn(m);
      }
    }
    return roh;
  }

  window.rootsFehlerDe = function (fehler) {
    if (fehler == null) return '';
    if (typeof fehler === 'string') return uebersetze(fehler);
    const msg = fehler.message || fehler.error_description || fehler.msg || fehler.error || String(fehler);
    return uebersetze(msg);
  };

  // alert/confirm
  try {
    const altAlert = window.alert.bind(window);
    window.alert = m => altAlert(m == null ? m : uebersetzeMehrzeilig(String(m)));
    const altConfirm = window.confirm.bind(window);
    window.confirm = m => altConfirm(m == null ? m : uebersetzeMehrzeilig(String(m)));
  } catch (_) { /* ohne Patch weiter */ }

  function uebersetzeMehrzeilig(s) {
    return s.split('\n').map(uebersetze).join('\n');
  }

  // Sichtbarer Text im DOM
  const UEBERSPRINGEN = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE', 'NOSCRIPT']);
  function pruefeKnoten(n) {
    if (n.nodeType !== 3) return;
    const p = n.parentNode;
    if (!p || UEBERSPRINGEN.has(p.nodeName) || p.isContentEditable) return;
    const alt = n.nodeValue;
    if (!alt || !/[a-z]{3}/i.test(alt)) return;
    const neu = uebersetze(alt);
    if (neu !== alt) n.nodeValue = neu;
  }
  function durchlaufe(wurzel) {
    if (wurzel.nodeType === 3) return pruefeKnoten(wurzel);
    if (wurzel.nodeType !== 1 || UEBERSPRINGEN.has(wurzel.nodeName)) return;
    const w = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
    let k; while ((k = w.nextNode())) pruefeKnoten(k);
  }
  function start() {
    if (!document.body) return;
    durchlaufe(document.body);
    new MutationObserver(liste => {
      for (const m of liste) {
        if (m.type === 'characterData') pruefeKnoten(m.target);
        else m.addedNodes.forEach(durchlaufe);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
