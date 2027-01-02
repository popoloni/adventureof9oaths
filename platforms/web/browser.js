// Questo adattatore usa le stesse coordinate logiche e la stessa sceneggiatura
// del disegnatore iPadOS. Lo script del gioco rimane in un ambito privato.
(() => {
  // La chiave automatica rimane compatibile con le partite già avviate.
  // Ogni libro riceve la propria chiave quando viene creato l'HTML.
  const chiave = /*STORAGE*/"";
  function chiaveSlot(indice) {
    return Number.isInteger(indice) && indice >= 1 && indice <= 3
      ? chiave + '.slot.' + indice : '';
  }
  function leggi(nome) {
    if (!nome) return '';
    try { return localStorage.getItem(nome) || ''; }
    catch (_) { return ''; }
  }
  function scrivi(nome, testo) {
    if (!nome || typeof testo !== 'string') return false;
    try {
      const dati = JSON.parse(testo);
      if (!dati || typeof dati !== 'object' || Array.isArray(dati)) return false;
      // Preserve the last pre-8 copy once, independently for each slot.
      if (dati.edition8 && !localStorage.getItem(nome + '.before8')) {
        const old = localStorage.getItem(nome);
        if (old && !JSON.parse(old).edition8) localStorage.setItem(nome + '.before8', old);
      }
      // Un solo setItem, senza cancellare la copia precedente in caso di quota esaurita.
      localStorage.setItem(nome, testo);
      return localStorage.getItem(nome) === testo;
    } catch (_) {
      // La pagina può essere aperta anche senza permesso di scrittura.
      return false;
    }
  }
  window.readSlot = indice => leggi(chiaveSlot(indice));
  window.writeSlot = (indice, testo) => scrivi(chiaveSlot(indice), testo);
  const traccia = /*AUDIO*/"";
  const iniziale = leggi(chiave);
  let ultimoSalvataggio = iniziale;
  // Only loop levels survive blur. The brief effects are never queued.
  const samples = /*EFFECTS*/{};
  const players = new Map(), levels = new Map(), ramps = new Map();
  let primoTocco = false, inPrimoPiano = !document.hidden;
  // Lo stesso orologio serve per gesti, animazioni e scadenze delle scene.
  // Più notifiche di sospensione consecutive contano come una sola pausa.
  let sospesoDa = inPrimoPiano ? null : performance.now(), durataPause = 0;
  function oraDiGioco() {
    return (sospesoDa ?? performance.now()) - durataPause;
  }
  function canPlay() { return primoTocco && inPrimoPiano && !document.hidden; }
  function stopEffects() {
    for (const [k,p] of players) if (!p.loop) p.pause();
  }
  function audioBus(k,v) {
    if (k === 'stopEffects') { stopEffects(); return; }
    const loop = ['music','wind','sea'].includes(k);
    if (loop) levels.set(k,v);
    if (!canPlay() || !v) {
      const current = players.get(k);
      clearInterval(ramps.get(k));
      if (current) { current.pause(); current.volume=0; }
      return;
    }
    const src = k==='music' ? traccia : samples[k];
    if (!src || typeof Audio==='undefined') return;
    let p=players.get(k);
    if (!p) {
      p=new Audio(src); p.loop=loop; p.volume=0; players.set(k,p);
    }
    if (!loop) { p.currentTime=0; p.volume=v; }
    else {
      clearInterval(ramps.get(k));
      const from=p.volume;
      let step=0;
      const timer=setInterval(()=>{
        p.volume=Math.max(0,Math.min(1,from+(v-from)*++step/10));
        if (step>=10) clearInterval(timer);
      },36);
      ramps.set(k,timer);
    }
    if (p.paused) p.play()?.catch(()=>{});
  }
  function aggiornaMusica() {
    if (!canPlay()) {
      for (const [k,p] of players) { clearInterval(ramps.get(k)); p.pause(); }
      return;
    }
    for (const [k,v] of levels) if (v && players.get(k)?.paused!==false) audioBus(k,v);
  }
  window.persist = testo => {
    const salvato = scrivi(chiave, testo);
    if (salvato) ultimoSalvataggio = testo;
    return salvato;
  };
  // The reviewer owns a separate, per-book diary. An inaccessible or damaged
  // diary must never look like an empty one that is safe to overwrite.
  const reviewKey73 = chiave + '.review73';
  let reviewCopy73;
  function reviewRead73() {
    try {
      reviewCopy73 = localStorage.getItem(reviewKey73);
      return reviewCopy73 === null ? '' : reviewCopy73 || '!';
    } catch (_) { reviewCopy73 = undefined; return '!'; }
  }
  function reviewWrite73(raw) {
    try {
      // Another tab may have appended a comment while the editor was open.
      if (reviewCopy73 !== localStorage.getItem(reviewKey73)) return false;
      if (!scrivi(reviewKey73, raw)) return false;
      reviewCopy73 = raw;
      return true;
    } catch (_) { return false; }
  }
  function reviewExport73(filename, content, lang) {
    try {
      const link = document.createElement('a');
      const file = new File([content],filename,{type:'text/plain;charset=utf-8'});
      if (!('download' in link)) {
        const share = {files:[file], title:lang==='en'?'Scene notes':'Note di scena'};
        if (!navigator.canShare?.(share)) return false;
        navigator.share(share).catch(err=>{
          if (err.name!=='AbortError') alert(lang==='en'?'Sharing failed. Your comments are still saved.':'Condivisione non riuscita. I commenti restano salvati.');
        });
        return true;
      }
      const url = URL.createObjectURL(file);
      try {
        link.download = filename;
        link.href = url;
        document.body.append(link);
        link.click();
      } finally {
        link.remove();
        // Safari may still be reading from the URL after click() returns.
        setTimeout(()=>URL.revokeObjectURL(url),60000);
      }
      return true;
    } catch (_) { return false; }
  }
  const gioco = (function (persist, writeSlot, readSlot) {
    // Keep callbacks to the game private. Native dialog focus and hit testing
    // prevent taps, editing gestures and shortcuts from reaching the canvas.
    function reviewEditor73(title, subtitle, initial, lang) {
      const dialog = document.getElementById('review73');
      if (!dialog?.showModal || dialog.open) return false;
      const field = id => dialog.querySelector('#review-'+id);
      const note = field('text'), save = field('save'), error = field('error');
      const en = lang === 'en';
      dialog.lang = en ? 'en' : 'it';
      field('title').textContent = title;
      field('subtitle').textContent = subtitle;
      field('label').textContent = en ? 'Scene comment' : 'Commento alla scena';
      field('guide').textContent = en ? 'The scene is recorded automatically. What would you change, and why?'
        : 'La scena viene registrata automaticamente. Cosa cambieresti e perché?';
      field('cancel').textContent = en ? 'Cancel' : 'Annulla';
      save.textContent = en ? 'Save comment' : 'Salva commento';
      note.placeholder = en ? 'Which detail, line or action needs attention?' : 'Quale dettaglio, battuta o azione vuoi rivedere?';
      note.value = initial || '';
      note.oninput = () => {
        const n = note.value.length;
        field('count').textContent = n + ' / 5000';
        error.textContent = n>5000 ? (en ? 'Shorten the comment.' : 'Accorcia il commento.') : '';
        save.disabled = n>5000 || !note.value.trim();
      };
      note.oninput();
      const viewport = window.visualViewport;
      function fit() {
        const h = viewport?.height ?? window.innerHeight;
        dialog.style.setProperty('--review-height', h+'px');
        dialog.style.setProperty('--review-center', ((viewport?.offsetTop || 0)+h/2)+'px');
        dialog.classList.toggle('compact', h<450);
      }
      function close() {
        viewport?.removeEventListener('resize', fit);
        viewport?.removeEventListener('scroll', fit);
        dialog.close();
        note.value = '';
      }
      function cancel() {
        reviewCancel73();
        close();
      }
      dialog.oncancel = e=>{ e.preventDefault(); cancel(); };
      field('cancel').onclick = cancel;
      save.onclick = () => {
        if (save.disabled) return;
        if (reviewSubmit73(note.value.trim())) close();
        else error.textContent = en ? 'Save failed. Copy your text before closing. Check storage and other open tabs.'
          : 'Salvataggio non riuscito. Copia il testo prima di chiudere. Controlla lo spazio e le altre schede aperte.';
      };
      note.onkeydown = e=>{
        if (e.key==='Enter' && (e.ctrlKey || e.metaKey) && !e.isComposing) {
          e.preventDefault();
          save.click();
        }
      };
      fit();
      try { dialog.showModal(); } catch (_) { return false; }
      viewport?.addEventListener('resize', fit);
      viewport?.addEventListener('scroll', fit);
      note.focus();
      return true;
    }
/*GIOCO*/
    return {
      boot, event, frame,
      checkpoint: () => typeof checkpoint === 'function' && checkpoint(),
      snapshot: () => typeof debugState === 'function' ? debugState() : null
    };
  })(window.persist, window.writeSlot, window.readSlot);

  const schermo = document.querySelector('main');
  const tela = schermo.querySelector('canvas');
  const ctx = tela.getContext('2d', {alpha: false});
  const figure = Object.create(null);
  const dita = new Map();
  let ultimo = null, numero = 0, rapporto = 0, pronto = false;

  function dimensiona() {
    const spazio = schermo.getBoundingClientRect();
    const k = Math.min(spazio.width / 1500, spazio.height / 1000);
    if (!(k > 0)) return;
    rapporto = window.devicePixelRatio || 1;
    // Mantiene il rapporto 3:2 anche dopo l'arrotondamento ai pixel fisici.
    const passo = Math.max(1, Math.min(1365, Math.round(500 * k * rapporto)));
    if (tela.width !== 3 * passo || tela.height !== 2 * passo) {
      interrompi();
      tela.width = 3 * passo;
      tela.height = 2 * passo;
      ultimo = null;
    }
    tela.style.width = (1500 * k) + 'px';
    tela.style.height = (1000 * k) + 'px';
  }

  function bordo(c) {
    const [, x, y, w, h, radius] = c;
    const r = Math.max(0, Math.min(radius || 0, w / 2, h / 2));
    ctx.beginPath();
    if (r === 0) { ctx.rect(x, y, w, h); return; }
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function colora(c, i) {
    if (c[i]) { ctx.fillStyle = c[i]; ctx.fill(); }
    const spessore = c[i + 2] == null ? 1 : c[i + 2];
    if (c[i + 1] && spessore > 0) {
      ctx.strokeStyle = c[i + 1];
      ctx.lineWidth = spessore;
      ctx.stroke();
    }
  }

  const tondo = 'ui-rounded, "SF Pro Rounded", "Avenir Next", "Trebuchet MS", system-ui, sans-serif';
  const libro = 'Georgia, "Iowan Old Style", "Times New Roman", serif';
  const misure = new Map();
  function scritta(c) {
    const [, testo, x, y, corpo, tinta, stile, allinea, limite] = c;
    if (!testo || !tinta) return;
    const font = (stile === 'italic' ? 'italic ' : '') +
      (stile === 'normal' ? '500 ' : '700 ') + Math.max(1, corpo) + 'px ' +
      (stile === 'book' || stile === 'italic' ? libro : tondo);
    ctx.font = font;
    ctx.fillStyle = tinta;
    ctx.textAlign = allinea === 'left' || allinea === 'right' ? allinea : 'center';
    ctx.textBaseline = 'middle';
    let scala = 1;
    if (limite > 0) {
      const chiave = font + '|' + testo;
      let w = misure.get(chiave);
      if (w == null) {
        w = ctx.measureText(testo).width;
        if (misure.size >= 640) misure.clear();
        misure.set(chiave, w);
      }
      if (w > limite) scala = limite / w;
    }
    if (c[10]) {
      const width = ctx.measureText(testo).width;
      const left = allinea === 'left' ? 0 : allinea === 'right' ? -width : -width/2;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scala, scala);
      ctx.textAlign = 'left';
      let start = 0;
      for (const [at, n] of c[10]) {
        ctx.fillStyle = tinta;
        if (at > start) ctx.fillText(testo.slice(start, at), left + ctx.measureText(testo.slice(0,start)).width, 0);
        ctx.fillStyle = c[9];
        ctx.fillText(testo.slice(at, at+n), left + ctx.measureText(testo.slice(0,at)).width, 0);
        start = at+n;
      }
      ctx.fillStyle = tinta;
      if (start < testo.length) ctx.fillText(testo.slice(start), left + ctx.measureText(testo.slice(0,start)).width, 0);
      ctx.restore();
    }
    else if (scala === 1) ctx.fillText(testo, x, y);
    else {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scala, scala);
      ctx.fillText(testo, 0, 0);
      ctx.restore();
    }
  }

  function disegna(lista) {
    let livelli = 0;
    ctx.save();
    ctx.setTransform(tela.width / 1500, 0, 0, tela.height / 1000, 0, 0);
    ctx.fillStyle = '#0b101b';
    ctx.fillRect(0, 0, 1500, 1000);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (const c of lista) {
      switch (c[0]) {
        case 'img': {
          const img = figure[c[1]];
          if (!img) throw new Error('Immagine mancante: ' + c[1] + '.png');
          if (c.length >= 10 && c[8] > 0 && c[9] > 0) {
            const x = Math.floor(c[6]), y = Math.floor(c[7]);
            const w = Math.ceil(c[6] + c[8]) - x;
            const h = Math.ceil(c[7] + c[9]) - y;
            ctx.drawImage(img, x, y, w, h, c[2], c[3], c[4], c[5]);
          } else {
            ctx.drawImage(img, c[2], c[3], c[4], c[5]);
          }
          break;
        }
        case 'box': bordo(c); colora(c, 6); break;
        case 'oval':
          ctx.beginPath();
          ctx.ellipse(c[1], c[2], Math.abs(c[3]), Math.abs(c[4]), 0, 0, Math.PI * 2);
          colora(c, 5);
          break;
        case 'poly': {
          const p = c[1];
          if (p.length < 4) break;
          ctx.beginPath();
          ctx.moveTo(p[0], p[1]);
          for (let i = 2; i + 1 < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
          if (c[5]) ctx.closePath();
          colora(c, 2);
          break;
        }
        case 'txt': scritta(c); break;
        case 'save': ctx.save(); livelli++; break;
        case 'restore': if (livelli > 0) { ctx.restore(); livelli--; } break;
        case 'move': ctx.translate(c[1], c[2]); break;
        case 'scale': ctx.scale(c[1], c[2] == null ? c[1] : c[2]); break;
        case 'turn': ctx.rotate(c[1]); break;
        case 'alpha': ctx.globalAlpha = Math.max(0, Math.min(1, c[1])); break;
        // BEGIN stride
        case 'cut': {
          const points = c[1];
          ctx.beginPath();
          ctx.moveTo(points[0], points[1]);
          for (let i=2; i<points.length; i+=2) ctx.lineTo(points[i], points[i+1]);
          ctx.closePath();
          ctx.clip();
          break;
        }
        // END stride
        case 'clip': bordo(c); ctx.clip(); break;
      }
    }
    while (livelli-- > 0) ctx.restore();
    ctx.restore();
  }

  function fotogramma() {
    if (rapporto !== (window.devicePixelRatio || 1)) dimensiona();
    const comandi = gioco.frame(oraDiGioco());
    if (comandi !== ultimo) {
      disegna(JSON.parse(comandi));
      ultimo = comandi;
    }
    requestAnimationFrame(fotogramma);
  }

  function interrompi() {
    const ora = oraDiGioco();
    for (const dito of dita.values()) gioco.event('cancel', dito.id, dito.x, dito.y, ora);
    dita.clear();
  }

  function inoltra(tipo, e) {
    if (e.cancelable) e.preventDefault();
    if (!pronto) return;
    const puntatore = e.pointerId;
    if (tipo === 'down') {
      if (e.button !== 0 || dita.has(puntatore)) return;
      primoTocco = true;
      attiva(true);
      if (!inPrimoPiano) return;
      dita.set(puntatore, { id: ++numero });
      try { tela.setPointerCapture(puntatore); } catch (_) {}
    }
    const dito = dita.get(puntatore);
    if (!dito) return;
    if (tipo !== 'cancel') {
      const r = tela.getBoundingClientRect();
      dito.x = (e.clientX - r.left) * 1500 / r.width;
      dito.y = (e.clientY - r.top) * 1000 / r.height;
    }
    if (tipo === 'up' || tipo === 'cancel') dita.delete(puntatore);
    gioco.event(tipo, dito.id, dito.x, dito.y, oraDiGioco());
    if (tipo === 'up') aggiornaMusica();
  }

  for (const tipo of ['down', 'move', 'up', 'cancel']) {
    tela.addEventListener('pointer' + tipo, e => inoltra(tipo, e), {passive: false});
  }
  tela.addEventListener('lostpointercapture', e => inoltra('cancel', e));
  for (const tipo of ['contextmenu','dragstart','selectstart','gesturestart','gesturechange','gestureend']) {
    document.addEventListener(tipo, e => {
      if (!e.target?.closest?.('#review73')) e.preventDefault();
    }, {passive: false});
  }
  function attiva(stato) {
    const visibile = stato && !document.hidden;
    if (visibile !== inPrimoPiano) {
      const ora = performance.now();
      if (visibile) {
        durataPause += ora - sospesoDa;
        sospesoDa = null;
      } else sospesoDa = ora;
      inPrimoPiano = visibile;
    }
    if (!visibile && pronto) {
      interrompi();
      // Una scheda in chiusura non deve sovrascrivere una partita più recente
      // salvata in un'altra scheda dello stesso libro.
      if (leggi(chiave) === ultimoSalvataggio) gioco.checkpoint();
    }
    aggiornaMusica();
  }
  addEventListener('blur', () => attiva(false));
  addEventListener('pagehide', () => attiva(false));
  addEventListener('focus', () => attiva(true));
  addEventListener('pageshow', () => attiva(true));
  document.addEventListener('visibilitychange', () => attiva(!document.hidden));
  document.addEventListener('freeze', () => attiva(false));
  document.addEventListener('resume', () => attiva(true));
  addEventListener('resize', dimensiona);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(dimensiona).observe(schermo);
  tela.addEventListener('contextrestored', () => { ultimo = null; });
  dimensiona();

  const dati = /*IMMAGINI*/{};
  const attesa = document.getElementById('attesa');
  async function avvia() {
    // Tre immagini per volta limitano il picco di memoria su iPad.
    const coda = Object.keys(dati);
    async function caricaImmagini() {
      while (coda.length) {
        const nome = coda.shift();
        const img = new Image();
        await new Promise((ok, errore) => {
          img.onload = ok;
          img.onerror = () => errore(new Error('File PNG illeggibile: ' + nome));
          img.src = 'data:image/png;base64,' + dati[nome];
          delete dati[nome];
        });
        if (img.decode) await img.decode();
        figure[nome] = img;
      }
    }
    await Promise.all([caricaImmagini(), caricaImmagini(), caricaImmagini()]);
    gioco.boot(iniziale);
    fotogramma();
    window.adventure = gioco;
    pronto = true;
    attesa?.remove();
  }
  avvia().catch(errore => {
    if (attesa) attesa.textContent = 'Riapri il file completo. / Please reopen the complete file.';
    console.error(errore);
  });
})();
