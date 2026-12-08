/* Shared behaviour: opening animation, work cards, experience, contact. */
(function () {
  var S = window.SITE;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  /* ---- Work cards, grouped by purpose ---- */
  var grid = $('#work-grid');
  var look = /c.html$/.test(location.pathname) ? '?look=c' : '';
  function card(w) {
    var c = el('a', 'card'), story = w.kind !== 'Demo';
    c.href = w.href + (story ? look : '');
    c.appendChild(el('span', 'tag', w.cat + ' · ' + w.kind));
    c.appendChild(el('h3', '', w.title));
    c.appendChild(el('p', '', w.line));
    c.appendChild(el('span', 'more', story ? 'Read the story →' : 'Open demo →'));
    return c;
  }
  var groups = S.groups.slice();
  S.work.forEach(function (w) {
    w.group = w.group || 'More work';
    if (groups.indexOf(w.group) < 0) groups.push(w.group);
  });
  groups.forEach(function (name) {
    var mine = S.work.filter(function (w) { return w.group === name; });
    if (!mine.length) return;
    /* real work first, then demos */
    mine.sort(function (a, b) { return (a.kind === 'Demo') - (b.kind === 'Demo'); });
    var box = el('div', 'work-group'), cards = el('div', 'cards');
    box.appendChild(el('h3', '', name));
    mine.forEach(function (w) { cards.appendChild(card(w)); });
    box.appendChild(cards);
    grid.appendChild(box);
  });

  /* ---- How I use AI ---- */
  S.method.forEach(function (m, i) {
    var step = el('div', 'step');
    step.appendChild(el('b', '', String(i + 1)));
    step.appendChild(el('h3', '', m[0]));
    step.appendChild(el('p', '', m[1]));
    $('#method').appendChild(step);
  });
  $('#guide').href = S.guide;

  /* ---- Experience ---- */
  S.experience.forEach(function (x) {
    var row = el('div', 'job');
    row.appendChild(el('span', 'when', x.when));
    var body = el('div');
    body.appendChild(el('h3', '', x.role));
    body.appendChild(el('p', 'org', x.org));
    body.appendChild(el('p', '', x.text));
    row.appendChild(body);
    $('#jobs').appendChild(row);
  });
  $('#education').textContent = S.education;
  S.skills.forEach(function (s) { $('#skills').appendChild(el('span', 'chip', s)); });

  /* ---- Resume + contact ---- */
  $$('[data-resume]').forEach(function (a) { a.href = S.resume + (/c.html$/.test(location.pathname) ? '?look=c' : ''); });
  /* Same as the original site: the form shows a notice and sends nothing. No email address on the page. */
  $('#contact-form').onsubmit = function (e) {
    e.preventDefault();
    window.alert('Send Button Disabled. Contact is on application resume. Thank you for your Visit');
    this.reset();
  };

  /* ---- Opening animation: once per visit, skippable, replayable ---- */
  var intro = $('#intro'), scenes = $$('.scene', intro), bar = $('.prog', intro), timer = null;
  /* Closing scene: vector art drawn in code, animated by CSS (styles in base.css). */
  function words(text, from) {
    return text.split(' ').map(function (w, i) {
      return '<span style="animation-delay:' + (from + i * 0.2).toFixed(2) + 's">' + w + '</span>';
    }).join(' ');
  }
  scenes[scenes.length - 1].innerHTML =
    '<svg class="outro" viewBox="0 0 600 300" role="img" aria-label="A person waving next to a robot that holds a Hire me sign">' +
      '<g class="spark"><path d="M70 60l6 16 16 6-16 6-6 16-6-16-16-6 16-6z"/><path d="M530 40l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"/><path d="M300 18l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/></g>' +
      '<g class="me">' +
        '<path class="body" d="M130 262v-62c0-36 26-56 60-56s60 20 60 56v62z"/>' +
        '<g class="wave"><path class="arm" d="M238 190c26-6 36-30 38-56"/><circle class="skin" cx="277" cy="126" r="15"/></g>' +
        '<circle class="skin" cx="190" cy="104" r="42"/>' +
        '<path class="phones" d="M146 104a44 44 0 0 1 88 0"/><rect class="cup" x="138" y="94" width="17" height="30" rx="8"/><rect class="cup" x="225" y="94" width="17" height="30" rx="8"/>' +
        '<circle class="ink" cx="176" cy="104" r="4.5"/><circle class="ink" cx="204" cy="104" r="4.5"/><path class="smile" d="M174 120q16 15 32 0"/>' +
        '<path class="lap" d="M142 212h96l8 50h-112z"/><circle class="dot" cx="190" cy="237" r="7"/>' +
      '</g>' +
      '<g class="bot">' +
        '<path class="line" d="M420 112V86"/><circle class="dot" cx="420" cy="80" r="8"/>' +
        '<rect class="shell" x="378" y="112" width="84" height="66" rx="20"/>' +
        '<circle class="eye" cx="402" cy="144" r="8"/><circle class="eye" cx="438" cy="144" r="8"/>' +
        '<rect class="shell" x="388" y="186" width="64" height="76" rx="14"/>' +
        '<g class="sign"><path class="line" d="M452 214l54-32"/><rect class="board" x="472" y="122" width="116" height="60" rx="8"/><text x="530" y="161" text-anchor="middle">HIRE ME</text></g>' +
      '</g>' +
      '<path class="line floor" d="M60 264h480"/>' +
    '</svg>' +
    '<p class="cap">' + words('Take a look at my page', 0.3) + '<br><b>' + words('and consider hiring me.', 1.5) + '</b></p>';

  /* Narration + music. Browsers may block sound until the visitor clicks; then we wait on a start screen. */
  var music = new Audio(intro.dataset.audio), snd = el('button', 'sound'), start = el('button', 'start');
  var token = 0;
  music.preload = 'auto';
  snd.type = start.type = 'button';
  start.innerHTML = '<span class="ring">▶</span>Tap anywhere to start<small>sound on</small>';
  intro.appendChild(start);
  intro.appendChild(snd);
  function label() { snd.textContent = music.muted ? '🔇 Unmute' : '🔊 Sound on · mute'; }
  var fading = null;
  function reset() {
    token++;
    clearTimeout(timer);
    clearTimeout(fading);
    intro.classList.remove('leaving');
    music.pause();
    scenes.forEach(function (s) { s.classList.remove('on'); });
    intro.classList.remove('gate');
    bar.style.width = '0';
  }
  /* Dissolve into the page: the current screen stays up while the overlay fades out. */
  function stop() {
    if (!intro.classList.contains('on') || intro.classList.contains('leaving')) return;
    token++;
    clearTimeout(timer);
    music.pause();
    intro.classList.add('leaving');
    document.body.classList.remove('locked');
    fading = setTimeout(function () { reset(); intro.classList.remove('on'); }, 1200);
  }
  function run() {
    var n = 0;
    (function step() {
      if (n >= scenes.length) { stop(); return; }
      scenes.forEach(function (s) { s.classList.remove('on'); });
      void intro.offsetWidth;
      scenes[n].classList.add('on');
      bar.style.width = ((n + 1) / scenes.length * 100) + '%';
      timer = setTimeout(step, +scenes[n++].dataset.ms);
    })();
  }
  function play() {
    reset();
    var mine = token, begun = false;
    intro.classList.add('on');
    document.body.classList.add('locked');
    music.muted = false;
    music.currentTime = 0;
    label();
    function begin() { if (mine === token && !begun) { begun = true; clearTimeout(slow); run(); } }
    var slow = setTimeout(begin, 4000);   /* audio slow to load: do not leave a blank screen */
    music.play().then(begin, function (err) {
      if (mine !== token) return;
      if (err.name !== 'NotAllowedError') { begin(); return; }
      clearTimeout(slow);
      intro.classList.add('gate');
    });
  }
  intro.addEventListener('click', function (e) {
    if (intro.classList.contains('gate') && !e.target.closest('.skip')) play();
  });
  snd.onclick = function () { music.muted = !music.muted; label(); };
  $('.skip', intro).onclick = stop;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') stop(); });
  $('#replay').onclick = play;

  /* Play on every visit and every refresh. Skip when coming back from another page of this site,
     or when a link points at one section (e.g. /#contact). */
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav = performance.getEntriesByType('navigation')[0];
  var reload = !!nav && nav.type === 'reload';
  var internal = document.referrer.indexOf(location.origin + '/') === 0;
  if (!calm && (reload || (!location.hash && !internal))) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo(0, 0);
    play();
  }
})();
