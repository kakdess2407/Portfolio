/* Satish Kakde Portfolio — interactivity + full-page Three.js galaxy voyage */
(function () {
  'use strict';

  /* ---------- Year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Theme (dark / light) ----------
     Initial theme is set pre-paint by the inline script in <head>.
     Scene materials are registered here so the 3D background can adapt:
     on a white page, additive glows are darkened so they stay visible. */
  var sceneThemeMats = [];
  function registerThemeMat(mat, lightHex) {
    sceneThemeMats.push({ mat: mat, dark: mat.color.getHex(), light: lightHex });
  }
  function applySceneTheme(isLight) {
    sceneThemeMats.forEach(function (e) { e.mat.color.setHex(isLight ? e.light : e.dark); });
  }
  function currentTheme() { return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'; }
  var themeToggle = document.getElementById('themeToggle');
  function setTheme(t, save) {
    document.documentElement.dataset.theme = t;
    if (save) { try { localStorage.setItem('portfolio-theme', t); } catch (e) { /* private mode */ } }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
      themeToggle.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f4f6ff' : '#0b1026');
    applySceneTheme(t === 'light');
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      setTheme(currentTheme() === 'light' ? 'dark' : 'light', true);
    });
  }
  setTheme(currentTheme(), false);

  /* ---------- Sticky nav shadow ---------- */
  var nav = document.getElementById('topnav');
  addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', scrollY > 24);
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- Active nav link on scroll ---------- */
  var sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact']
    .map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var navAnchors = links.querySelectorAll('a[href^="#"]');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        navAnchors.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(function (s) { spy.observe(s); });

  /* ---------- Typing effect ---------- */
  var roles = ['Software Engineer', 'Backend Developer', 'Node.js · Python · Django', 'REST APIs & Microservices', 'PostgreSQL · MySQL Expert'];
  var typedEl = document.getElementById('typed'), ri = 0, ci = 0, deleting = false;
  (function type() {
    var word = roles[ri];
    typedEl.textContent = word.slice(0, ci);
    var delay = deleting ? 38 : 78;
    if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 320; }
    ci += deleting ? -1 : 1;
    setTimeout(type, delay);
  })();

  /* ---------- Reveal on scroll + skill bars + counters ---------- */
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
    document.querySelectorAll('.bar i').forEach(function (b) { b.style.width = b.dataset.w + '%'; });
    document.querySelectorAll('.counter').forEach(function (el) { el.textContent = (+el.dataset.target).toFixed(+(el.dataset.decimals || 0)); });
  }
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('visible');
      en.target.querySelectorAll('.bar i').forEach(function (bar) { bar.style.width = bar.dataset.w + '%'; });
      en.target.querySelectorAll('.counter').forEach(runCounter);
      revealIO.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { revealIO.observe(el); });

  function runCounter(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    var target = parseFloat(el.dataset.target), dec = +(el.dataset.decimals || 0), t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1400, 1);
      el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- 3D tilt cards (fine-pointer devices only) ---------- */
  if (matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      var inner = card.querySelector('.tilt-inner') || card;
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        inner.style.transform = 'rotateY(' + ((x - .5) * 10) + 'deg) rotateX(' + ((.5 - y) * 10) + 'deg)';
        inner.style.setProperty('--mx', x * 100 + '%');
        inner.style.setProperty('--my', y * 100 + '%');
      });
      card.addEventListener('mouseleave', function () { inner.style.transform = ''; });
    });
  }

  /* ---------- Contact form -> real email via Web3Forms AJAX (works on GitHub Pages, no backend) ----------
     Switched from FormSubmit (measured 50–77s, HTTP 500s, activation resets)
     to Web3Forms (typically 1–2s, free 250 emails/month, no activation).
     The access key is public by design on static sites — manage/lock it to
     your domain at https://web3forms.com dashboard. */
  var contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var btn = document.getElementById('sendBtn');
    var status = document.getElementById('formStatus');
    var subject = (f.subject.value || '').trim();
    var emailVal = f.email.value.trim().toLowerCase();

    function showError(msg) {
      status.className = 'form-note error';
      status.textContent = msg;
      f.email.focus();
    }

    /* --- 1) Strict format: local@label.label.tld ---
       (TLD must be letters, >=2 chars; rejects abc@pqr, a@b, a@@x.com,
       a@x..com, .a@x.com etc. — stricter than the browser's built-in check,
       which wrongly allows single-word domains like abc@pqr) --- */
    var atParts = emailVal.split('@');
    var domain = atParts.length === 2 ? atParts[1] : '';
    if (emailVal.length > 254 || atParts.length !== 2 || !atParts[0] ||
        /^\.|\.$|\.\./.test(atParts[0]) ||
        !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(domain)) {
      showError('❌ Please enter a correct email (e.g. name@gmail.com) — I will reply to the same email.');
      return;
    }

    /* --- 2) Disposable / temporary / placeholder domains --- */
    var blockedDomains = [
      'mailinator.com', 'guerrillamail.com', 'guerrillamailblock.com', 'sharklasers.com', 'grr.la',
      'spam4.me', 'yopmail.com', 'yopmail.net', 'maildrop.cc', 'mailnesia.com', 'temp-mail.org',
      'temp-mail.io', 'tempail.com', '10minutemail.com', '10minutemail.net', 'throwaway.email',
      'trashmail.com', 'trashmail.me', 'fakeinbox.com', 'mintemail.com', 'getnada.com',
      'emailondeck.com', 'mytemp.email', 'example.com', 'example.org', 'example.net', 'test.com', 'domain.com'
    ];
    if (blockedDomains.indexOf(domain) !== -1) {
      showError('❌ Temporary/fake emails are not accepted. Please use your real email so I can reply.');
      return;
    }

    var payload = {
      access_key: '4057c418-4bfc-413f-b267-68dd1f1ea9ee',
      name: f.name.value.trim(),
      email: emailVal,
      subject: subject || 'New message from your Portfolio',
      message: f.message.value.trim(),
      botcheck: ''
    };

    function proceed() {
      btn.disabled = true;
      btn.textContent = 'Sending…';
      status.className = 'form-note sending';
      status.textContent = 'Sending your message…';
      /* Safety timeout (25s) so the button never hangs forever; on timeout
         the visitor keeps their typed message and gets a direct-email link. */
      var controller = ('AbortController' in window) ? new AbortController() : null;
      var timeoutTimer = controller ? setTimeout(function () { controller.abort(); }, 25000) : null;
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, data: d }; }); })
        .then(function (res) {
          var data = res.data || {};
          var serverMsg = String(data.message || '');
          if (res.ok && (data.success === true || data.success === 'true')) {
            status.className = 'form-note success';
            status.textContent = '✅ Message sent successfully! I will reply to your email soon.';
            contactForm.reset();
          } else {
            throw new Error(serverMsg || 'Send failed');
          }
        })
        .catch(function (err) {
          clearTimeout(timeoutTimer);
          status.className = 'form-note error';
          if (err && err.name === 'AbortError') {
            status.innerHTML = '❌ Sending timed out — your message is still filled above: please press Send again, or email directly at <a href="mailto:satishkakde7447@gmail.com" style="color:var(--cyan);text-decoration:underline">satishkakde7447@gmail.com</a>';
          } else {
            status.innerHTML = '❌ Could not send right now. Please email me directly at <a href="mailto:satishkakde7447@gmail.com" style="color:var(--cyan);text-decoration:underline">satishkakde7447@gmail.com</a>';
          }
        })
        .then(function () { clearTimeout(timeoutTimer); btn.disabled = false; btn.textContent = 'Send Message ↗'; });
    }

    /* --- 3) Live MX check via DNS-over-HTTPS: does this domain receive mail?
       Random domains (no MX record, or NXDOMAIN) are rejected. Subdomain
       emails fall back to the parent domain. If the DNS lookup itself
       fails/times out we let the message through — never punish a genuine
       visitor for a lookup outage. --- */
    btn.disabled = true;
    btn.textContent = 'Checking…';
    status.className = 'form-note sending';
    status.textContent = 'Checking your email…';
    var mxController = ('AbortController' in window) ? new AbortController() : null;
    var mxTimer = mxController ? setTimeout(function () { mxController.abort(); }, 6000) : null;
    function mxLookup(name) {
      return fetch('https://dns.google/resolve?name=' + encodeURIComponent(name) + '&type=MX', {
        signal: mxController ? mxController.signal : undefined
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data || typeof data.Status !== 'number') return 'unknown';
          var answers = data.Answer || [];
          if (answers.some(function (a) { return a.type === 15; })) return 'mx';
          if (answers.some(function (a) { return a.type === 5; })) return 'unknown'; /* CNAME — don't block */
          return 'nomx';
        })
        .catch(function () { return 'unknown'; });
    }
    mxLookup(domain)
      .then(function (res) {
        if (res !== 'nomx') return true; /* MX found, or lookup inconclusive -> pass */
        var labels = domain.split('.');
        if (labels.length > 2) {
          return mxLookup(labels.slice(1).join('.')).then(function (r2) { return r2 !== 'nomx'; });
        }
        return false;
      })
      .then(function (ok) {
        clearTimeout(mxTimer);
        if (ok) {
          proceed();
        } else {
          btn.disabled = false;
          btn.textContent = 'Send Message ↗';
          showError('❌ This email domain cannot receive mail. Please enter a correct email (e.g. name@gmail.com) so I can reply.');
        }
      })
      .catch(function () { clearTimeout(mxTimer); proceed(); });
  });

  /* =====================================================================
     🌌 FULL-PAGE 3D BACKGROUND — a scroll-driven voyage through space.
     The canvas is FIXED behind all content. As the visitor scrolls, the
     camera travels down a tall starfield and passes a DIFFERENT galaxy /
     black hole placed along each section of the page:
       Hero      → violet/cyan spiral + GOLD black hole
       About     → pink spiral galaxy
       Skills    → edge-on blue spiral
       Experience→ indigo spiral + ICE-BLUE black hole
       Projects  → tight orange/pink ring galaxy
       Education → teal spiral + VIOLET/PINK black hole
       Contact   → emerald/cyan spiral finale
     Plus nebula glows and ~4000 stars in a 3D volume (real parallax).
     Graceful fallback (CSS gradients) if WebGL/CDN is unavailable.
     ===================================================================== */
  try {
    if (typeof THREE !== 'undefined') init3D();
  } catch (err) { /* gradient background still looks great without WebGL */ }

  function init3D() {
    var canvas = document.getElementById('bg3d');
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 220);
    camera.position.set(0, 3, 9);

    var countFactor = innerWidth < 768 ? 0.45 : 1; /* fewer particles on mobile */
    var spinners = [];     /* {obj, speed} galaxy point clouds */
    var bhSpinners = [];   /* {obj, speed} accretion disks    */
    var halos = [];        /* {sprite, base, phase}           */
    var photonRings = [];  /* {mat, phase}                    */
    var infallSystems = [] /* animated infall particle data   */;
    var systems = [];      /* {group, xFrac, y, z} placed galaxies */
    var nebulas = [];      /* {sprite, xFrac, y, z}           */

    /* Soft round glow texture (stars/halo look round, not square) */
    function makeGlowTexture() {
      var c = document.createElement('canvas'); c.width = c.height = 128;
      var g = c.getContext('2d');
      var grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.25, 'rgba(255,255,255,0.65)');
      grad.addColorStop(0.6, 'rgba(255,255,255,0.18)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    }
    var glowTex = makeGlowTexture();

    /* Streaky accretion-disk texture for a given colour palette */
    function makeDiskTexture(cols) {
      var c = document.createElement('canvas'); c.width = c.height = 512;
      var g = c.getContext('2d');
      for (var i = 0; i < 1200; i++) {
        var radius = 62 + Math.pow(Math.random(), 0.75) * 192;
        var a0 = Math.random() * Math.PI * 2;
        var len = 0.05 + Math.random() * 0.30;
        g.beginPath();
        g.arc(256, 256, radius, a0, a0 + len);
        g.strokeStyle = 'rgba(' + cols[(Math.random() * cols.length) | 0] + ',' + (0.04 + Math.random() * 0.42) + ')';
        g.lineWidth = 0.6 + Math.random() * 2.4;
        g.stroke();
      }
      g.globalCompositeOperation = 'destination-in';
      var mask = g.createRadialGradient(256, 256, 0, 256, 256, 256);
      mask.addColorStop(0, 'rgba(0,0,0,0)');
      mask.addColorStop(0.24, 'rgba(0,0,0,0)');
      mask.addColorStop(0.32, 'rgba(0,0,0,1)');
      mask.addColorStop(0.72, 'rgba(0,0,0,0.85)');
      mask.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = mask; g.fillRect(0, 0, 512, 512);
      return new THREE.CanvasTexture(c);
    }

    /* Galaxy factory — every system is a tilted spiral of stars, optionally
       with a black hole (event horizon + photon ring + disk + infall) */
    function createGalaxy(o) {
      var group = new THREE.Group();
      group.rotation.x = o.tiltX;
      group.rotation.z = o.tiltZ || 0;

      var count = Math.round(o.count * countFactor);
      var pos = new Float32Array(count * 3), colArr = new Float32Array(count * 3);
      var cIn = new THREE.Color(o.inner), cMid = new THREE.Color(o.mid),
          cOut = new THREE.Color(o.outer), cAcc = new THREE.Color(o.accent);
      for (var i = 0; i < count; i++) {
        var r = Math.pow(Math.random(), 1.35) * o.radius;
        var branchAngle = ((i % o.branches) / o.branches) * Math.PI * 2;
        var spinAngle = r * o.spin;
        var spread = (0.10 + r * 0.11) * (0.3 + Math.random() * 0.7);
        var rx = (Math.random() - 0.5) * 2 * spread, rz = (Math.random() - 0.5) * 2 * spread;
        var ry = (Math.random() - 0.5) * 0.35 * (1 - r / o.radius);
        pos.set([Math.cos(branchAngle + spinAngle) * r + rx, ry, Math.sin(branchAngle + spinAngle) * r + rz], i * 3);
        var t = r / o.radius;
        var col = t < 0.5 ? cIn.clone().lerp(cMid, t * 2) : cMid.clone().lerp(cOut, (t - 0.5) * 2);
        if (Math.random() < (o.accentChance || 0.1)) col.lerp(cAcc, 0.6);
        colArr.set([col.r, col.g, col.b], i * 3);
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
      var mat = new THREE.PointsMaterial({
        size: o.size, map: glowTex, transparent: true, depthWrite: false,
        blending: THREE.AdditiveBlending, vertexColors: true, sizeAttenuation: true
      });
      registerThemeMat(mat, 0x6f6f6f);
      var points = new THREE.Points(geo, mat);
      group.add(points);
      spinners.push({ obj: points, speed: o.spinSpeed });

      if (o.coreGlow) {
        var cg = new THREE.Sprite(new THREE.SpriteMaterial({
          map: glowTex, color: o.coreGlow, transparent: true, opacity: 0.35,
          blending: THREE.AdditiveBlending, depthWrite: false
        }));
        registerThemeMat(cg.material, 0x8a8a8a);
        var cgs = o.radius * 0.55;
        cg.scale.set(cgs, cgs, 1);
        group.add(cg);
      }

      if (o.bh) {
        var bh = o.bh;
        var bhSpin = new THREE.Group();
        group.add(bhSpin);
        bhSpinners.push({ obj: bhSpin, speed: bh.spinSpeed || 0.012 });

        var core = new THREE.Mesh(
          new THREE.SphereGeometry(0.52, 32, 32),
          new THREE.MeshBasicMaterial({ color: 0x000000 }) /* black in both themes */
        );
        bhSpin.add(core);

        var ringMat = new THREE.MeshBasicMaterial({
          color: bh.photon, transparent: true, opacity: 0.95,
          blending: THREE.AdditiveBlending, depthWrite: false
        });
        registerThemeMat(ringMat, 0x8a6a4a);
        var photon = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.045, 12, 90), ringMat);
        photon.rotation.x = Math.PI / 2;
        bhSpin.add(photon);
        photonRings.push({ mat: ringMat, phase: Math.random() * 6 });

        var diskTex = makeDiskTexture(bh.diskCols);
        [[0.62, 2.2, 1], [1.7, 3.0, 0.30]].forEach(function (d) {
          var dm = new THREE.MeshBasicMaterial({
            map: diskTex, transparent: true, opacity: d[2],
            blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
          });
          registerThemeMat(dm, 0x8a6a4a);
          var disk = new THREE.Mesh(new THREE.RingGeometry(d[0], d[1], 140, 1), dm);
          disk.rotation.x = Math.PI / 2;
          bhSpin.add(disk);
        });

        var haloMat = new THREE.SpriteMaterial({
          map: glowTex, color: bh.halo, transparent: true, opacity: 0.5,
          blending: THREE.AdditiveBlending, depthWrite: false
        });
        registerThemeMat(haloMat, 0x9a7a5a);
        var halo = new THREE.Sprite(haloMat);
        halo.scale.set(2.6, 2.6, 1);
        group.add(halo);
        halos.push({ sprite: halo, base: 2.6, phase: Math.random() * 6 });

        /* Matter spiralling into this black hole */
        var ic = Math.round((bh.infallCount || 500) * countFactor);
        var iPos = new Float32Array(ic * 3), iRad = [], iAng = [], iThk = [];
        for (var k = 0; k < ic; k++) {
          iRad.push(0.7 + Math.random() * 3.4);
          iAng.push(Math.random() * Math.PI * 2);
          iThk.push((Math.random() - 0.5) * 0.3);
        }
        var iGeo = new THREE.BufferGeometry();
        iGeo.setAttribute('position', new THREE.BufferAttribute(iPos, 3));
        var iMat = new THREE.PointsMaterial({
          size: 0.05, map: glowTex, color: bh.infall, transparent: true, opacity: 0.9,
          depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
        });
        registerThemeMat(iMat, 0x8a6a4a);
        group.add(new THREE.Points(iGeo, iMat));
        infallSystems.push({ geo: iGeo, pos: iPos, radius: iRad, angle: iAng, thick: iThk, count: ic });
      }
      return group;
    }

    function addSystem(opts, xFrac, y, z, scale) {
      var g = createGalaxy(opts);
      g.scale.setScalar(scale);
      g.position.set(0, y, z);
      scene.add(g);
      systems.push({ group: g, xFrac: xFrac, y: y, z: z });
      return g;
    }

    var GOLD = ['255,214,150', '255,170,80', '255,122,60', '255,92,42', '255,235,200', '255,150,90'];
    var ICE = ['200,240,255', '140,200,255', '90,160,255', '160,220,255', '220,245,255', '110,180,250'];
    var VIOLET = ['255,190,240', '230,140,255', '190,100,255', '255,160,220', '240,180,255', '210,120,250'];

    /* --- The voyage: one system per page zone, descending as you scroll --- */
    addSystem({ /* Hero — violet/cyan spiral + GOLD black hole */
      count: 9000, radius: 7, branches: 3, spin: 0.55, size: 0.07, tiltX: 1.08, tiltZ: 0, spinSpeed: 0.00045,
      inner: 0xffd9a3, mid: 0xa855f7, outer: 0x22d3ee, accent: 0xec4899, accentChance: 0.10,
      bh: { diskCols: GOLD, halo: 0xff9a3c, photon: 0xffd9a0, infall: 0xffc37a, infallCount: 600, spinSpeed: 0.012 }
    }, 0.72, 5.6, 0, 0.55);

    addSystem({ /* About — pink spiral */
      count: 4200, radius: 6.5, branches: 2, spin: 0.8, size: 0.06, tiltX: 0.95, tiltZ: 0.5, spinSpeed: -0.00035,
      inner: 0xfbcfe8, mid: 0xe879f9, outer: 0x818cf8, accent: 0x22d3ee, accentChance: 0.08, coreGlow: 0xf0abfc
    }, -0.8, -1, -6, 0.5);

    addSystem({ /* Skills — edge-on blue spiral */
      count: 4800, radius: 7.5, branches: 4, spin: 0.45, size: 0.065, tiltX: 1.32, tiltZ: -0.3, spinSpeed: 0.0003,
      inner: 0xe0f2fe, mid: 0x38bdf8, outer: 0x6366f1, accent: 0xf9a8d4, accentChance: 0.06, coreGlow: 0x7dd3fc
    }, 0.85, -7.5, -10, 0.68);

    addSystem({ /* Experience — indigo spiral + ICE-BLUE black hole */
      count: 5200, radius: 6.8, branches: 3, spin: 0.7, size: 0.06, tiltX: 1.0, tiltZ: 0.35, spinSpeed: -0.0004,
      inner: 0xc7d2fe, mid: 0x818cf8, outer: 0x6366f1, accent: 0x22d3ee, accentChance: 0.12,
      bh: { diskCols: ICE, halo: 0x38bdf8, photon: 0xbae6fd, infall: 0x7dd3fc, infallCount: 450, spinSpeed: 0.010 }
    }, -0.55, -14, -4, 0.5);

    addSystem({ /* Projects — tight orange/pink ring galaxy */
      count: 3800, radius: 6, branches: 2, spin: 1.25, size: 0.06, tiltX: 1.15, tiltZ: -0.6, spinSpeed: 0.0005,
      inner: 0xffedd5, mid: 0xfb923c, outer: 0xec4899, accent: 0xa855f7, accentChance: 0.10, coreGlow: 0xfdba74
    }, 0.8, -20.5, -7, 0.52);

    addSystem({ /* Education — teal spiral + VIOLET/PINK black hole */
      count: 4600, radius: 7.2, branches: 3, spin: 0.6, size: 0.065, tiltX: 1.05, tiltZ: 0.25, spinSpeed: -0.00038,
      inner: 0xccfbf1, mid: 0x2dd4bf, outer: 0xa855f7, accent: 0xec4899, accentChance: 0.10,
      bh: { diskCols: VIOLET, halo: 0xd946ef, photon: 0xf5d0fe, infall: 0xf0abfc, infallCount: 480, spinSpeed: 0.011 }
    }, -0.78, -27, -9, 0.62);

    addSystem({ /* Contact finale — emerald/cyan spiral */
      count: 3600, radius: 7, branches: 3, spin: 0.5, size: 0.06, tiltX: 1.2, tiltZ: -0.2, spinSpeed: 0.00028,
      inner: 0xd1fae5, mid: 0x34d399, outer: 0x0ea5e9, accent: 0xffd9a3, accentChance: 0.08, coreGlow: 0x6ee7b7
    }, 0.55, -33.5, -12, 0.7);

    /* --- Starfield volume the camera flies through (parallax depth) --- */
    var starCount = Math.round((innerWidth < 768 ? 1800 : 4200));
    var sPos = new Float32Array(starCount * 3), sCol = new Float32Array(starCount * 3);
    var starPalette = [new THREE.Color(0xffffff), new THREE.Color(0xa5b4fc), new THREE.Color(0x67e8f9), new THREE.Color(0xf9a8d4), new THREE.Color(0xffd9a3)];
    for (var si = 0; si < starCount; si++) {
      sPos.set([(Math.random() - 0.5) * 46, 10 - Math.random() * 54, -24 + Math.random() * 28], si * 3);
      var sc = starPalette[(Math.random() * starPalette.length) | 0];
      sCol.set([sc.r, sc.g, sc.b], si * 3);
    }
    var sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    sGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
    var starMat = new THREE.PointsMaterial({
      size: 0.09, map: glowTex, transparent: true, opacity: 0.8, depthWrite: false,
      blending: THREE.AdditiveBlending, vertexColors: true, sizeAttenuation: true
    });
    registerThemeMat(starMat, 0x777777);
    scene.add(new THREE.Points(sGeo, starMat));

    /* --- Soft nebula glows scattered through the voyage --- */
    [[0xff8b3d, -0.6, 3, -18, 20], [0xa855f7, 0.7, -8, -20, 24], [0x22d3ee, -0.7, -18, -19, 18],
     [0xec4899, 0.6, -28, -21, 22], [0x6366f1, -0.5, -37, -18, 20]].forEach(function (n) {
      var nm = new THREE.SpriteMaterial({
        map: glowTex, color: n[0], transparent: true, opacity: 0.13,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      registerThemeMat(nm, 0x9a9a9a);
      var sprite = new THREE.Sprite(nm);
      sprite.scale.set(n[4], n[4], 1);
      sprite.position.set(0, n[2], n[3]);
      scene.add(sprite);
      nebulas.push({ sprite: sprite, xFrac: n[1], y: n[2], z: n[3] });
    });

    /* --- Mouse parallax + scroll-driven camera flight --- */
    var mx = 0, my = 0;
    addEventListener('pointermove', function (e) {
      mx = (e.clientX / innerWidth - .5); my = (e.clientY / innerHeight - .5);
    }, { passive: true });

    var reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var CAM_TOP = 3, CAM_TRAVEL = 41; /* camera flies from y=3 down to y=-38 */

    function layout() {
      systems.forEach(function (s) {
        var dist = 9 - s.z;
        var visW = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist * camera.aspect;
        s.group.position.x = s.xFrac * visW / 2;
      });
      nebulas.forEach(function (n) {
        var dist = 9 - n.z;
        var visW = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist * camera.aspect;
        n.sprite.position.x = n.xFrac * visW / 2;
      });
    }

    function resize() {
      var w = innerWidth, h = innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      layout();
      if (reducedMotion) renderFrame(0);
    }
    addEventListener('resize', resize);

    var t = 0;
    function renderFrame(now) {
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      var progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      var targetY = CAM_TOP - progress * CAM_TRAVEL;
      /* gentle woven flight path + mouse parallax, smoothed */
      var desiredX = mx * 1.3 + Math.sin(progress * Math.PI * 4) * 0.4;
      var desiredY = targetY - my * 0.8;
      camera.position.x += (desiredX - camera.position.x) * 0.06;
      camera.position.y += (desiredY - camera.position.y) * 0.07;
      camera.lookAt(0, camera.position.y, 0);
      renderer.render(scene, camera);
    }

    function animate() {
      requestAnimationFrame(animate);
      if (reducedMotion) return;
      t += 0.016;
      spinners.forEach(function (s) { s.obj.rotation.y += s.speed; });
      bhSpinners.forEach(function (s) { s.obj.rotation.y -= s.speed; });
      halos.forEach(function (h) {
        var pulse = h.base + Math.sin(t * 1.8 + h.phase) * 0.15;
        h.sprite.scale.set(pulse, pulse, 1);
      });
      photonRings.forEach(function (p) { p.mat.opacity = 0.8 + Math.sin(t * 2.6 + p.phase) * 0.2; });
      starMat.opacity = 0.72 + Math.sin(t * 0.8) * 0.14; /* gentle twinkle */
      infallSystems.forEach(function (sys) {
        for (var k = 0; k < sys.count; k++) {
          sys.angle[k] += 0.012 * (2.2 / Math.max(sys.radius[k], 0.7));
          sys.radius[k] -= 0.007 * (1.6 / Math.max(sys.radius[k], 0.7));
          if (sys.radius[k] < 0.58) { sys.radius[k] = 2.5 + Math.random() * 1.9; sys.angle[k] = Math.random() * Math.PI * 2; }
          sys.pos.set([Math.cos(sys.angle[k]) * sys.radius[k], sys.thick[k] * sys.radius[k] * 0.35, Math.sin(sys.angle[k]) * sys.radius[k]], k * 3);
        }
        sys.geo.attributes.position.needsUpdate = true;
      });
      renderFrame(t);
    }

    resize();
    applySceneTheme(currentTheme() === 'light');
    if (reducedMotion) {
      addEventListener('scroll', function () { renderFrame(0); }, { passive: true });
      renderFrame(0);
    } else {
      animate();
    }
  }
})();
