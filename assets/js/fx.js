/* Swiss Cloisons Solutions — effets v3 : couleur qui revient sous le curseur, sous-menu des métiers,
   frise, liste des projets, apparitions en cascade. Chargé après core.js sur toutes les pages. */
(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var SCS = window.SCS || {};
  var calm = html.classList.contains('calm');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var gsap = window.gsap, ST = window.ScrollTrigger;

  /* ---------- Sous-menu des métiers (survol, clavier, toucher) */
  d.querySelectorAll('[data-drop]').forEach(function (drop) {
    var btn = drop.querySelector('button');
    var set = function (on) { drop.classList.toggle('is-open', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false'); };
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!drop.classList.contains('is-open')); });
    drop.addEventListener('mouseenter', function () { btn.setAttribute('aria-expanded', 'true'); });
    drop.addEventListener('mouseleave', function () { set(false); });
    drop.addEventListener('focusout', function (e) { if (!drop.contains(e.relatedTarget)) set(false); });
    d.addEventListener('click', function (e) { if (!drop.contains(e.target)) set(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drop.classList.contains('is-open')) { set(false); btn.focus(); } });
  });

  /* ---------- La couleur revient sous le curseur
     La photo reste en couleur dans la page ; une copie en noir et blanc la recouvre, percée d'un cercle qui suit le curseur.
     Au toucher, la couleur revient quand la photo passe au milieu de l'écran. Mode calme et sans JavaScript : photo en couleur. */
  var chromas = Array.prototype.slice.call(d.querySelectorAll('[data-chroma]'));
  if (chromas.length && !calm) {
    chromas.forEach(function (box) {
      var img = box.querySelector('img');
      if (!img) return;
      var gris = img.cloneNode(false);
      gris.className = 'chroma__gris';
      gris.alt = '';
      gris.setAttribute('aria-hidden', 'true');
      gris.removeAttribute('data-i18n-attr');
      gris.removeAttribute('fetchpriority');
      img.insertAdjacentElement('afterend', gris);
      box.__gris = gris;
    });
    if (fine) {
      chromas.forEach(function (box) {
        var gris = box.__gris, st = { r: 0 }, rect = null, tw = null;
        if (!gris) return;
        var rayon = function () { rect = gris.getBoundingClientRect(); return Math.max(150, Math.min(rect.width, rect.height) * 0.42); };
        var draw = function () { gris.style.setProperty('--cr', st.r.toFixed(1) + 'px'); };
        var move = function (e) {
          if (!rect) return;
          gris.style.setProperty('--cx', (e.clientX - rect.left).toFixed(1) + 'px');
          gris.style.setProperty('--cy', (e.clientY - rect.top).toFixed(1) + 'px');
        };
        var to = function (r, dur, ease) {
          if (tw) tw.kill();
          if (gsap) tw = gsap.to(st, { r: r, duration: dur, ease: ease, onUpdate: draw });
          else { st.r = r; draw(); }
        };
        /* la couleur part du curseur, gagne toute la photo et y reste : la page se réchauffe à mesure qu'on la parcourt */
        var fini = false;
        var plein = function () { rect = gris.getBoundingClientRect(); return Math.sqrt(rect.width * rect.width + rect.height * rect.height) + 40; };
        var ouvrir = function (dur) { if (fini) return; fini = true; if (tw) tw.kill(); var R = plein(); if (gsap) tw = gsap.to(st, { r: R, duration: dur, ease: 'power2.inOut', onUpdate: draw, onComplete: function () { box.classList.add('is-couleur'); } }); else box.classList.add('is-couleur'); };
        box.addEventListener('pointerenter', function (e) { if (fini) return; rayon(); move(e); ouvrir(1.5); });
        box.addEventListener('pointermove', move, { passive: true });
        /* la photo d'ouverture se colore toute seule, depuis son centre */
        if (box.closest('.ph')) setTimeout(function () { if (fini) return; rayon(); gris.style.setProperty('--cx', (rect.width / 2).toFixed(1) + 'px'); gris.style.setProperty('--cy', (rect.height / 2).toFixed(1) + 'px'); ouvrir(2.2); }, 900);
        window.addEventListener('scroll', function () { rect = null; }, { passive: true });
        box.addEventListener('pointermove', function () { if (!rect) rect = gris.getBoundingClientRect(); }, { passive: true });
      });
      /* au clavier : la carte ou le lien qui reçoit le focus passe en couleur */
      d.addEventListener('focusin', function (e) { var b = e.target.closest ? e.target.closest('a, article') : null; if (b) b.querySelectorAll('[data-chroma]').forEach(function (x) { x.classList.add('is-couleur'); }); });
    } else if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-couleur'); io.unobserve(x.target); } });
      }, { rootMargin: '-30% 0px -30% 0px', threshold: 0 });
      chromas.forEach(function (box) { if (box.closest('.ph')) setTimeout(function () { box.classList.add('is-couleur'); }, 900); else io.observe(box); });
    } else {
      chromas.forEach(function (box) { box.classList.add('is-couleur'); });
    }
  }

  /* ---------- Liste des projets : le nom du projet en cours s'allume dans la marge */
  var liens = d.querySelectorAll('[data-pf-lien]');
  if (liens.length && window.IntersectionObserver) {
    var map = {};
    liens.forEach(function (a) { map[a.getAttribute('data-pf-lien')] = a; });
    var ioP = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        liens.forEach(function (a) { a.classList.remove('is-actif'); a.removeAttribute('aria-current'); });
        var a = map[x.target.id];
        if (a) { a.classList.add('is-actif'); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    d.querySelectorAll('[data-pf]').forEach(function (el) { ioP.observe(el); });
  }

  /* ---------- Devis : le métier d'où l'on vient est déjà coché */
  if (d.body.getAttribute('data-page') === 'devis') {
    var m = /[?&]travaux=([a-z]+)/.exec(window.location.search);
    if (m) {
      setTimeout(function () {
        var box = d.querySelector('input[name="travaux"][value="' + m[1] + '"]');
        if (box && !box.checked) { box.checked = true; box.dispatchEvent(new Event('change', { bubbles: true })); }
      }, 0);
    }
  }

  if (!gsap || !ST || calm) return;
  (SCS.boot && SCS.boot.then ? SCS.boot : Promise.resolve()).then(function () {
    /* apparitions en cascade */
    d.querySelectorAll('[data-stagger]').forEach(function (el) {
      gsap.from(el.children, { y: 28, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' } });
    });
    /* frise : la ligne de bois se trace, les dates arrivent */
    d.querySelectorAll('[data-frise]').forEach(function (el) {
      var l = el.querySelector('.frise__ligne i');
      if (l) gsap.fromTo(l, { '--k': 0 }, { '--k': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 55%', scrub: 0.6 } });
      gsap.from(el.querySelectorAll('.frise__pas'), { y: 30, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.14, scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' } });
    });
    /* portfolio : la photo se dévoile comme une cloison qui coulisse */
    d.querySelectorAll('[data-pf]').forEach(function (el, n) {
      var v = el.querySelector('.pf__visuel');
      if (!v) return;
      var from = n % 2 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
      gsap.fromTo(v, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' } });
    });
    /* bandeau d'appel : le filet de bois se pose */
    d.querySelectorAll('.appel__bois').forEach(function (el) {
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: 0.5 } });
    });
    /* ouverture de la page Entreprise : la photo recule doucement */
    var fond = d.querySelector('.ph__fond img');
    if (fond) gsap.fromTo(fond, { scale: 1.14 }, { scale: 1, duration: 2.2, ease: 'expo.out' });
  });
})();
