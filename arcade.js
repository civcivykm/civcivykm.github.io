/* Portfolio arcade — a small 3D retro game room built with Three.js (r128).
   Five cabinets, one per part of the CV. Click a cabinet and the camera flies
   to its screen; the content is drawn on the screen like a game menu. */
(function () {
  'use strict';
  const APP = window.APP;
  const canvas = document.getElementById('scene');
  const isTouch = matchMedia('(pointer: coarse)').matches;
  let ok = false;
  try { ok = !!window.THREE && !!(canvas.getContext('webgl2') || canvas.getContext('webgl')); } catch (e) {}
  if (!ok) { APP.showSite(); document.getElementById('toGame').hidden = true; return; }

  /* ===================== content ===================== */
  const LINKS = {
    play: () => 'https://adventure-run.onrender.com',
    code: () => 'https://github.com/civcivykm/adventure_run',
    mail: () => 'mailto:oykumcoban19@gmail.com',
    in: () => 'https://www.linkedin.com/in/tu%C4%9Fba-%C3%B6yk%C3%BCm-%C3%A7oban-81a028335/',
    gh: () => 'https://github.com/civcivykm'
  };
  const TXT = {
    tr: {
      hintTouch: 'Portfolyo · kaydır ve dokun', tagline: 'PORTFOLYO  ·  WEB & OYUN GELİŞTİRİCİ', read: 'Büyük yazıyla oku', press: 'İNCELE', pressTouch: 'DOKUN', sub: 'web & oyun geliştirici',
      names: { about: 'HAKKIMDA', experience: 'DENEYİM', projects: 'PROJELER', skills: 'YETENEKLER', contact: 'İLETİŞİM' },
      short: { about: 'Hakkımda', experience: 'Deneyim', projects: 'Projeler', skills: 'Yetenekler', contact: 'İletişim' },
      links: { play: 'Oyunu oyna', code: 'Kaynak kod', mail: 'E-posta', in: 'LinkedIn', gh: 'GitHub' },
      about: {
        name: 'Tuğba Öyküm Çoban', role: 'Web ve oyun geliştirici',
        text: "Trakya Üniversitesi'nde web tasarımı ve kodlama okuyorum, Software Persona'da yazılım geliştirme stajyeriyim. Three.js, WebGL ve Node.js ile tarayıcıda, kurulum gerektirmeden çalışan 3D oyunlar ve etkileşimli deneyimler geliştiriyorum. Şu an içinde dolaştığın bu salon da onlardan biri.",
        t2: 'YAZILIMDAN ÖNCE',
        text2: "Yıllarca e-ticaret ve müşteri deneyimi tarafında çalıştım: Trendyol ve Hepsiburada mağazaları yönettim, Galatasaray'ın online satış kanallarında müşterilerin sorunlarını çözdüm. Bu yüzden kod yazarken hep kullanıcının ekranda ne yaşadığını düşünüyorum.",
        facts: ['Software Persona: yazılım geliştirme stajyeri', '3 yıl müşteri deneyimi', 'İstanbul, Beylikdüzü', 'Uzaktan çalışmaya açık']
      },
      projects: {
        caption: 'Oynanış videosu · Adventure Run',
        desc: 'Adventure Time evreninden ilham alan, tarayıcıda oynanan 3D sonsuz koşu oyunu. Three.js tabanlı bir koşu oyunu altyapısını full-stack bir ürüne dönüştürdüm.',
        bullets: ['Yeni tema, karakter ve voxel modeller', 'Express + SQLite ile REST API', 'bcrypt ve JWT ile hesap sistemi', "Çevrimiçi liderlik tablosu, Render'da canlı"],
        t3: 'KULLANILANLAR', live: 'CANLI DEMO', src: 'KAYNAK KOD'
      },
      experience: [
        ['2026 – devam', 'Yazılım Geliştirme Stajyeri', 'Software Persona · TNC Group', 'Uzaktan eğitim stajı: SQL ve veritabanı, JavaScript, Figma ile UI/UX ve mobil uygulama; gerçek senaryolu ekip projeleri.'],
        ['Eyl 2024 – devam', 'Web Tasarımı ve Kodlama', 'Trakya Üniversitesi', 'Arayüz tasarımı, modern web standartları ve full-stack projeler.'],
        ['Tem 2023 – Tem 2026', 'Müşteri Temsilcisi', 'Turkcell Global Bilgi', "Galatasaray'ın online satış kanalları için telefon ve yazılı destek; sorun çözme ve süreç takibi."],
        ['Eyl 2021 – Şub 2022', 'Grafik Tasarım ve E-Ticaret Stajyeri', 'Motiker', 'Motosiklet kaplama ve T-shirt grafikleri, motiker.com ve pazaryeri operasyonları.'],
        ['Eyl 2018 – Haz 2022', 'E-Ticaret Operasyon Sorumlusu', 'Balkan E-Ticaret', 'Ev tekstili mağazaları: ürün listeleme, stok, fiyatlandırma, sipariş ve iade.']
      ],
      skills: [['Frontend ve 3D', ['JavaScript', 'Three.js', 'WebGL', 'HTML5', 'CSS3', 'Phaser.js', 'Vite']], ['Backend', ['Node.js', 'Express.js', 'SQLite', 'SQL', 'REST API', 'JWT', 'Firebase']], ['Tasarım ve araçlar', ['MagicaVoxel', 'Figma', 'Git ve GitHub', 'Render', 'CapCut']], ['İnsan tarafı', ['Problem çözme', 'Müşteri iletişimi', 'Takım çalışması', 'Hızlı adaptasyon']]],
      contact: {
        title: 'BİRLİKTE BİR ŞEY YAPALIM',
        text: 'Junior web ve oyun geliştirici pozisyonları ile staj fırsatlarına açığım. En hızlı e-postayla ulaşırsın. Linkler aşağıdaki düğmelerde.',
        rows: [['E-posta', 'oykumcoban19@gmail.com'], ['LinkedIn', 'Tuğba Öyküm Çoban'], ['GitHub', 'github.com/civcivykm']]
      }
    },
    en: {
      hintTouch: 'Portfolio · swipe and tap', tagline: 'PORTFOLIO  ·  WEB & GAME DEVELOPER', read: 'Read in large text', press: 'EXPLORE', pressTouch: 'TAP', sub: 'web & game developer',
      names: { about: 'ABOUT ME', experience: 'EXPERIENCE', projects: 'PROJECTS', skills: 'SKILLS', contact: 'CONTACT' },
      short: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
      links: { play: 'Play the game', code: 'Source code', mail: 'Email', in: 'LinkedIn', gh: 'GitHub' },
      about: {
        name: 'Tuğba Öyküm Çoban', role: 'Web & game developer',
        text: 'I study Web Design and Coding at Trakya University and I am a software development intern at Software Persona. I build 3D games and interactive experiences with Three.js, WebGL and Node.js that run in the browser with no installation. The room you are looking at is one of them.',
        t2: 'BEFORE SOFTWARE',
        text2: "I spent years on the e-commerce and customer side: I managed Trendyol and Hepsiburada stores and solved customer issues for Galatasaray's online sales channels. That is why I always think about what the user actually sees on screen.",
        facts: ['Software Persona: software development intern', '3 years of customer experience', 'Istanbul, Beylikdüzü', 'Open to remote work']
      },
      projects: {
        caption: 'Gameplay video · Adventure Run',
        desc: 'A 3D endless runner inspired by the Adventure Time universe, playable in the browser. I turned a Three.js-based runner foundation into a full-stack product.',
        bullets: ['New theme, character and voxel models', 'REST API with Express + SQLite', 'Accounts with bcrypt and JWT', 'Online leaderboard, live on Render'],
        t3: 'BUILT WITH', live: 'LIVE DEMO', src: 'SOURCE CODE'
      },
      experience: [
        ['2026 – now', 'Software Development Intern', 'Software Persona · TNC Group', 'Remote training internship: SQL and databases, JavaScript, UI/UX with Figma and mobile development; team projects on real scenarios.'],
        ['Sep 2024 – now', 'Web Design and Coding', 'Trakya University', 'Interface design, modern web standards and full-stack projects.'],
        ['Jul 2023 – Jul 2026', 'Customer Representative', 'Turkcell Global Bilgi', "Phone and written support for Galatasaray's online sales channels; solving problems and following up cases."],
        ['Sep 2021 – Feb 2022', 'Graphic Design & E-Commerce Intern', 'Motiker', 'Motorcycle wrap and T-shirt graphics, motiker.com and marketplace operations.'],
        ['Sep 2018 – Jun 2022', 'E-Commerce Operations Officer', 'Balkan E-Ticaret', 'Home-textile stores: listings, stock, pricing, orders and returns.']
      ],
      skills: [['Frontend & 3D', ['JavaScript', 'Three.js', 'WebGL', 'HTML5', 'CSS3', 'Phaser.js', 'Vite']], ['Backend', ['Node.js', 'Express.js', 'SQLite', 'SQL', 'REST API', 'JWT', 'Firebase']], ['Design & tools', ['MagicaVoxel', 'Figma', 'Git & GitHub', 'Render', 'CapCut']], ['People side', ['Problem solving', 'Customer communication', 'Teamwork', 'Fast adaptation']]],
      contact: {
        title: "LET'S BUILD SOMETHING",
        text: "I'm open to junior web and game developer roles and internships. Email is the fastest way to reach me. The links are on the buttons below.",
        rows: [['Email', 'oykumcoban19@gmail.com'], ['LinkedIn', 'Tuğba Öyküm Çoban'], ['GitHub', 'github.com/civcivykm']]
      }
    }
  };
  const L = () => TXT[APP.lang];

  // left to right; the featured project in the middle
  const CABS = [
    { id: 'about', color: '#ff5fa2', pages: 2, links: ['in', 'gh'] },
    { id: 'experience', color: '#ffb347', pages: 3, links: [] },
    { id: 'projects', color: '#2ee6d6', pages: 3, links: ['play', 'code'] },
    { id: 'skills', color: '#b49bff', pages: 1, links: [] },
    { id: 'contact', color: '#5ec8ff', pages: 1, links: ['mail', 'in', 'gh'] }
  ];

  /* ===================== renderer ===================== */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0e0a1a);
  scene.fog = new THREE.Fog(0x0e0a1a, 22, 48);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 120);

  scene.add(new THREE.AmbientLight(0x8070b0, 0.3));
  const hemi = new THREE.HemisphereLight(0xffb0d0, 0x1a0f2e, 0.3); scene.add(hemi);
  [[-3, 3.8, 3], [3, 3.8, 3], [0, 3.8, -1]].forEach(([x, y, z], i) => {
    const l = new THREE.PointLight(i === 2 ? 0xff9a6b : 0xb9a8ff, 0.55, 12, 1.6); l.position.set(x, y, z); scene.add(l);
  });

  /* ===================== textures drawn in code ===================== */
  function canvasTex(w, h, draw, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return t;
  }
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const floorTex = canvasTex(1024, 1024, (x, w, h) => {
    x.fillStyle = '#16131f'; x.fillRect(0, 0, w, h);
    const sp = ['#ffffff', '#ff5fa2', '#2ee6d6', '#ffb347', '#8a83a8'];
    for (let i = 0; i < 2600; i++) { x.globalAlpha = 0.1 + rnd() * 0.22; x.fillStyle = sp[i % 5]; const s = 1 + rnd() * 3; x.fillRect(rnd() * w, rnd() * h, s, s); }
    x.globalAlpha = 0.6; x.strokeStyle = '#2b253b'; x.lineWidth = 3;
    for (let i = 0; i <= w; i += 256) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
    x.globalAlpha = 1;
  }, [4, 5]);
  const wallTex = canvasTex(512, 512, (x, w, h) => {   // art-deco fluted panels
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#141026'); g.addColorStop(1, '#1e1834');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 32) { x.fillStyle = '#ffffff0b'; x.fillRect(i, 0, 14, h); x.fillStyle = '#00000030'; x.fillRect(i + 14, 0, 2, h); }
  }, [16, 1]);

  // a soft sunset environment so the glossy cabinets and chrome have something to reflect
  {
    const env = canvasTex(1024, 512, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#1a1236'); g.addColorStop(0.42, '#7a2a72'); g.addColorStop(0.5, '#ff8a5c'); g.addColorStop(0.56, '#3a1d52'); g.addColorStop(1, '#0d0a18');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#ffe2c4'; for (let i = 0; i < 6; i++) x.fillRect(80 + i * 160, 40, 70, 18);
    });
    env.mapping = THREE.EquirectangularReflectionMapping;
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromEquirectangular(env).texture;
  }

  const M = {
    floor: new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.92, metalness: 0, envMapIntensity: 0.15 }),
    wall: new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.85, envMapIntensity: 0.25 }),
    ceil: new THREE.MeshStandardMaterial({ color: 0x100c1e, roughness: 1, envMapIntensity: 0.1 }),
    body: new THREE.MeshStandardMaterial({ color: 0x0a0910, roughness: 0.28, metalness: 0.3, envMapIntensity: 0.6 }),
    black: new THREE.MeshStandardMaterial({ color: 0x050409, roughness: 0.15, metalness: 0.3 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xe6e2ee, roughness: 0.15, metalness: 1 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x2a2236, roughness: 0.6 })
  };
  const glowMat = hex => new THREE.MeshBasicMaterial({ color: hex, toneMapped: false });
  const box = (w, h, d, mat, x, y, z, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); (parent || scene).add(m); return m; };

  /* ===================== the room ===================== */
  const ROOM = { x: 12, zb: -4.6, zf: 22, h: 4.4 };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.x * 2, ROOM.zf - ROOM.zb), M.floor);
  floor.rotation.x = -Math.PI / 2; floor.position.z = (ROOM.zf + ROOM.zb) / 2; scene.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.x * 2, ROOM.zf - ROOM.zb), M.ceil);
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, ROOM.h, (ROOM.zf + ROOM.zb) / 2); scene.add(ceil);
  const wall = (w, x, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, ROOM.h), M.wall); m.position.set(x, ROOM.h / 2, z); m.rotation.y = ry; scene.add(m); };
  wall(ROOM.x * 2, 0, ROOM.zb, 0);
  wall(ROOM.zf - ROOM.zb, -ROOM.x, (ROOM.zf + ROOM.zb) / 2, Math.PI / 2);
  wall(ROOM.zf - ROOM.zb, ROOM.x, (ROOM.zf + ROOM.zb) / 2, -Math.PI / 2);
  wall(ROOM.x * 2, 0, ROOM.zf, Math.PI);
  // thin neon lines on the side walls: pink under the ceiling, teal along the floor
  [-1, 1].forEach(s => {
    box(0.03, 0.03, ROOM.zf - ROOM.zb, glowMat(0xff5fa2), s * (ROOM.x - 0.04), ROOM.h - 0.3, (ROOM.zf + ROOM.zb) / 2);
    box(0.03, 0.03, ROOM.zf - ROOM.zb, glowMat(0x2ee6d6), s * (ROOM.x - 0.04), 0.1, (ROOM.zf + ROOM.zb) / 2);
  });
  for (let z = -2; z < 18; z += 4) [-5, 0, 5].forEach(x => box(2.4, 0.03, 0.08, glowMat(0xffd9c2), x, ROOM.h - 0.02, z));
  const sunLight = new THREE.DirectionalLight(0xff9a6b, 0.45); sunLight.position.set(0, 2.6, -8); sunLight.target.position.set(0, 0, 4); scene.add(sunLight, sunLight.target);

  // soft glow sprite used behind lit things
  const glowTex = canvasTex(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#ffffffaa'); g.addColorStop(0.4, '#ffffff33'); g.addColorStop(1, '#ffffff00'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
  function glow(color, w, h, x, y, z, ry, parent, op) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: glowTex, color, transparent: true, opacity: op || 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.position.set(x, y, z); m.rotation.y = ry || 0; (parent || scene).add(m); return m;
  }

  // the back wall is one big window onto a sunset coast: sky, sun, sea, a skyline and palms
  function palm(x, bx, by, hgt, lean, s) {
    const tx = bx + lean, ty = by - hgt;
    x.strokeStyle = '#120a1f'; x.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const t0 = i / 12, t1 = (i + 1) / 12; x.lineWidth = (14 - i * 0.7) * s;
      const p = t => [bx + (tx - bx) * t + Math.sin(t * 3) * lean * 0.25, by - hgt * t];
      const [a, b] = p(t0), [c, d] = p(t1); x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }
    x.fillStyle = '#120a1f';
    for (let k = 0; k < 9; k++) {
      const ang = -Math.PI / 2 + (k - 4) * 0.42 + (k > 4 ? 0.2 : -0.2), L = (110 + (k % 3) * 25) * s;
      const ex = tx + Math.cos(ang) * L, ey = ty + Math.sin(ang) * L * 0.55 + L * 0.45;
      const mx = tx + Math.cos(ang) * L * 0.5, my = ty + Math.sin(ang) * L * 0.6 - 18 * s;
      x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(mx, my - 14 * s, ex, ey); x.quadraticCurveTo(mx, my + 10 * s, tx, ty + 6 * s); x.fill();
    }
  }
  const sunset = canvasTex(3072, 460, (x, w, h) => {
    const hz = h * 0.7, half = w / 2;
    const g = x.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, '#1a1238'); g.addColorStop(0.4, '#41205f'); g.addColorStop(0.75, '#b8456f'); g.addColorStop(0.93, '#f08a55'); g.addColorStop(1, '#f6b878');
    x.fillStyle = g; x.fillRect(0, 0, w, hz);
    const sea = x.createLinearGradient(0, hz, 0, h); sea.addColorStop(0, '#4d2a62'); sea.addColorStop(1, '#150d28');
    x.fillStyle = sea; x.fillRect(0, hz, w, h - hz);
    for (let bx = 0; bx < w * 0.27;) {                 // skyline on the left
      const bw = 34 + rnd() * 46, bh = 50 + rnd() * 90 * (1 - bx / (w * 0.3));
      x.fillStyle = '#170e2a'; x.fillRect(bx, hz - bh, bw, bh + 4);
      x.fillStyle = '#ffcf8a'; for (let wy = hz - bh + 8; wy < hz - 6; wy += 10) for (let wx = bx + 5; wx < bx + bw - 5; wx += 9) if (rnd() < 0.22) x.fillRect(wx, wy, 3, 4);
      bx += bw + 2;
    }
    x.fillStyle = '#120a1f'; x.fillRect(0, hz - 2, w * 0.27, 8);
    palm(x, 170, h + 10, 380, 50, 1.15); palm(x, 360, h + 5, 280, -30, 0.85); palm(x, 690, hz + 4, 100, 12, 0.32);
    // mirror the left half onto the right
    const tmp = document.createElement('canvas'); tmp.width = half; tmp.height = h; tmp.getContext('2d').drawImage(x.canvas, 0, 0, half, h, 0, 0, half, h);
    x.save(); x.translate(w, 0); x.scale(-1, 1); x.drawImage(tmp, 0, 0); x.restore();
    // the sun and its reflection in the middle
    const sg = x.createRadialGradient(half, hz, 0, half, hz, 380); sg.addColorStop(0, '#ffe3a880'); sg.addColorStop(1, '#ff8c4a00');
    x.fillStyle = sg; x.fillRect(half - 380, 0, 760, hz);
    const sun = x.createLinearGradient(0, hz - 120, 0, hz); sun.addColorStop(0, '#fff0c2'); sun.addColorStop(1, '#ffa452');
    x.fillStyle = sun; x.beginPath(); x.arc(half, hz, 110, Math.PI, 0); x.fill();
    x.fillStyle = '#ffb36b'; for (let i = 0; i < 14; i++) { const ww = 200 * (1 - i / 16); x.globalAlpha = 0.6 - i * 0.035; x.fillRect(half - ww / 2, hz + 6 + i * 9, ww, 3); } x.globalAlpha = 1;
  });
  {
    const ww = ROOM.x * 2 - 0.8, wh = 3.4, wy = 0.35 + wh / 2, wz = ROOM.zb + 0.02;
    const win = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), new THREE.MeshBasicMaterial({ map: sunset, toneMapped: false }));
    win.position.set(0, wy, wz); scene.add(win);
    const frame = M.black;
    [-ww / 2, -7.4, 7.4, ww / 2].forEach(mx => box(0.09, wh, 0.12, frame, mx, wy, wz + 0.05));
    box(ww + 0.1, 0.12, 0.14, frame, 0, 0.35, wz + 0.06); box(ww + 0.1, 0.12, 0.14, frame, 0, 0.35 + wh, wz + 0.06);
    glow(0xff8c4a, 16, 4, 0, 1.6, wz + 0.1, 0, null, 0.1);
  }

  // name and title on the glass, like an agency's lettering
  const signCanvas = document.createElement('canvas'); signCanvas.width = 2048; signCanvas.height = 512;
  const signTex = new THREE.CanvasTexture(signCanvas); signTex.encoding = THREE.sRGBEncoding;
  function drawNeonSign() {
    const x = signCanvas.getContext('2d'); x.clearRect(0, 0, 2048, 512); x.textAlign = 'center'; x.textBaseline = 'middle';
    let fs = 160; x.font = `italic 700 ${fs}px "Space Grotesk", sans-serif`;
    while (x.measureText('TUĞBA ÖYKÜM ÇOBAN').width > 1840) { fs -= 4; x.font = `italic 700 ${fs}px "Space Grotesk", sans-serif`; }
    const g = x.createLinearGradient(300, 0, 1748, 0); g.addColorStop(0, '#ffd6e8'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, '#ffd6e8');
    x.shadowColor = '#ff5fa2'; x.shadowBlur = 22; x.fillStyle = g; x.fillText('TUĞBA ÖYKÜM ÇOBAN', 1024, 210); x.shadowBlur = 0;
    const sub = L().tagline;
    x.font = '500 54px Rubik, sans-serif'; if ('letterSpacing' in x) x.letterSpacing = '12px';
    const tw = x.measureText(sub).width;
    x.shadowColor = '#2ee6d6'; x.shadowBlur = 10; x.fillStyle = '#eafffc'; x.fillText(sub, 1024 + 6, 380); x.shadowBlur = 0;
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillStyle = '#ffffff70'; const lw = 140, gap = 40; x.fillRect(1024 - tw / 2 - gap - lw, 378, lw, 3); x.fillRect(1024 + tw / 2 + gap, 378, lw, 3);
    signTex.needsUpdate = true;
  }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.15), new THREE.MeshBasicMaterial({ map: signTex, transparent: true, depthWrite: false, toneMapped: false }));
  sign.position.set(0, 3.22, ROOM.zb + 0.2); scene.add(sign);

  /* ===================== cabinets ===================== */
  // Five machines, each built like a different real cabinet type and dressed as a different (made-up) game:
  // a golden-age upright, a sit-down racing cockpit, a Japanese "candy" cabinet, a cocktail table and a pinball table.
  const SC = 1.3;                                   // all machines are built at real size, then scaled up a little
  const ARTS = [];                                   // side-art painters, repainted once the web fonts are in
  function extrudeSide(profile, width) {
    const s = new THREE.Shape(); profile.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b)));
    const g = new THREE.ExtrudeGeometry(s, { depth: width, bevelEnabled: false, curveSegments: 1 });
    g.rotateY(-Math.PI / 2); g.translate(width / 2, 0, 0);
    return g;
  }
  // a canvas texture that covers the profile's bounding box; paint(x, w, h, P) gets P(px, py) to place things in metres
  function artMat(profile, paint, opts) {
    const xs = profile.map(p => p[0]), ys = profile.map(p => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const W2 = 512, H2 = 1024, P = (px, py) => [(px - minX) / (maxX - minX) * W2, (1 - (py - minY) / (maxY - minY)) * H2];
    const t = canvasTex(W2, H2, () => {});
    const repaint = () => { seed = 21; const x = t.image.getContext('2d'); x.clearRect(0, 0, W2, H2); paint(x, W2, H2, P); t.needsUpdate = true; };
    repaint(); ARTS.push(repaint);
    t.repeat.set(1 / (maxX - minX), 1 / (maxY - minY)); t.offset.set(-minX / (maxX - minX), -minY / (maxY - minY));
    return new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: 0.35, metalness: 0.1, envMapIntensity: 0.5 }, opts || {}));
  }
  function boxArtMat(paint, w, h) {
    const t = canvasTex(w || 512, h || 512, () => {});
    const repaint = () => { seed = 31; const x = t.image.getContext('2d'); paint(x, t.image.width, t.image.height); t.needsUpdate = true; };
    repaint(); ARTS.push(repaint);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.1, envMapIntensity: 0.5 });
  }
  const gloss = (c, r) => new THREE.MeshStandardMaterial({ color: c, roughness: r == null ? 0.28 : r, metalness: 0.15, envMapIntensity: 0.6 });
  function logo(x, text, cx, cy, size, rot, fill, stroke) {
    x.save(); x.translate(cx, cy); x.rotate(rot || 0); x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `italic 700 ${size}px "Space Grotesk", sans-serif`;
    if (stroke) { x.lineWidth = size * 0.16; x.strokeStyle = stroke; x.lineJoin = 'round'; x.strokeText(text, 0, 0); }
    x.fillStyle = fill; x.fillText(text, 0, 0); x.restore();
  }
  const stars = (x, w, h, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = `rgba(255,255,255,${(a || 0.5) * (0.3 + rnd() * 0.7)})`; const s = 1 + rnd() * 3; x.fillRect(rnd() * w, rnd() * h, s, s); } };

  // the screen and its bezel share one group, so the bezel's opening always fits the screen exactly
  function makeScreen(parent, sw, sh, x, y, z, rotX, bez) {
    const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.x = rotX || 0; parent.add(grp);
    if (bez) {
      const mx = bez.mx == null ? bez.m : bez.mx, my = bez.my == null ? bez.m : bez.my;
      const bw = sw + 2 * mx, bh = sh + 2 * my, cw = 512, ch = Math.round(512 * bh / bw), k = cw / bw;
      const inner = [mx * k, my * k, sw * k, sh * k];
      const mat = boxArtMat((c, w, h) => {
        c.fillStyle = bez.fill || '#09080e'; c.fillRect(0, 0, w, h);
        if (bez.paint) bez.paint(c, w, h, inner, k);
        else if (bez.trim) { c.strokeStyle = bez.trim; c.lineWidth = 3; c.strokeRect(inner[0] - 2, inner[1] - 2, inner[2] + 4, inner[3] + 4); }
      }, cw, ch);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(bw, bh), mat); grp.add(b);
    }
    const attractC = document.createElement('canvas'); attractC.width = 512; attractC.height = 384;
    const contentC = document.createElement('canvas'); contentC.width = 1024; contentC.height = 768;
    const attractT = new THREE.CanvasTexture(attractC), contentT = new THREE.CanvasTexture(contentC);
    [attractT, contentT].forEach(t => { t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; });
    const screenMat = new THREE.MeshBasicMaterial({ map: attractT, toneMapped: false });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), screenMat); screen.position.z = 0.003; grp.add(screen);
    return { grp, screen, screenMat, attractC, attractT, contentC, contentT, sw, sh };
  }
  function makeMarquee(parent, w, x, y, z, rotX, twoSided) {
    const mqC = document.createElement('canvas'); mqC.width = 1024; mqC.height = 256;
    const mqT = new THREE.CanvasTexture(mqC); mqT.encoding = THREE.sRGBEncoding;
    const mqMat = new THREE.MeshBasicMaterial({ map: mqT, toneMapped: false });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), mqMat); m.position.set(x, y, z); m.rotation.x = rotX || 0; parent.add(m);
    if (twoSided) { const b = m.clone(); b.rotation.y = Math.PI; b.position.z -= 0.004; parent.add(b); }
    return { mqC, mqT, mqMat };
  }
  const btnMat = c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.2, roughness: 0.3 });
  function button(g, c, x, y, z, r) { const b = new THREE.Mesh(new THREE.CylinderGeometry(r || 0.026, r || 0.026, 0.022, 16), btnMat(c)); b.position.set(x, y, z); g.add(b); return b; }
  function joystick(g, c, x, y, z) {
    const s = new THREE.Group(); s.position.set(x, y, z); g.add(s);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.1, 8), M.metal); rod.position.y = 0.05; s.add(rod);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 12), new THREE.MeshStandardMaterial({ color: c, roughness: 0.3 })); ball.position.y = 0.11; s.add(ball);
    const dust = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 16), M.black); s.add(dust);
    return s;
  }
  function stool(g, x, z, h, col) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, h, 10), M.metal); p.position.set(x, h / 2, z); g.add(p);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.03, 24), M.metal); base.position.set(x, 0.015, z); g.add(base);
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.18, 0.09, 24), gloss(col, 0.6)); seat.position.set(x, h + 0.04, z); g.add(seat);
  }

  const BUILD = {
    /* golden-age upright: painted sides, art bezel, T-molding, two coin slots */
    about(g, col) {
      const W = 0.98;
      const prof = [[-0.45, 0], [0.42, 0], [0.42, 0.86], [0.66, 1.0], [0.64, 1.08], [0.36, 1.1], [0.22, 1.7], [0.52, 1.76], [0.52, 2.06], [0.4, 2.12], [-0.45, 2.12]];
      const side = artMat(prof, (x, w, h, P) => {
        const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ff5fa2'); gr.addColorStop(0.55, '#8a3ff0'); gr.addColorStop(1, '#2a1656');
        x.fillStyle = gr; x.fillRect(0, 0, w, h); stars(x, w, h, 120, 0.8);
        [[0.3, 0.62, 120, '#ffd166'], [0.7, 0.35, 70, '#2ee6d6'], [0.2, 0.2, 50, '#ffffff']].forEach(([u, v, r, c]) => { x.fillStyle = c; x.beginPath(); x.arc(u * w, v * h, r, 0, 6.3); x.fill(); });
        x.fillStyle = '#ffffffdd'; x.beginPath(); x.ellipse(w * 0.5, h * 0.42, 150, 80, 0, 0, 6.3); x.fill(); x.beginPath(); x.moveTo(w * 0.45, h * 0.49); x.lineTo(w * 0.38, h * 0.56); x.lineTo(w * 0.55, h * 0.49); x.fill();
        logo(x, '</>', w * 0.5, h * 0.42, 96, 0, '#8a3ff0');
        const [lx, ly] = P(0.0, 0.62); logo(x, 'HELLO WORLD', lx, ly, 92, 0, '#ffffff', '#2a1656');
      });
      g.add(new THREE.Mesh(extrudeSide(prof, W), [side, gloss(0x111018)]));
      [-1, 1].forEach(s => { box(0.025, 0.86, 0.04, gloss(0xff5fa2, 0.3), s * W / 2, 0.43, 0.41, g); box(0.025, 0.3, 0.04, gloss(0xff5fa2, 0.3), s * W / 2, 1.91, 0.51, g); });
      const tilt = Math.atan2(0.14, 0.6);
      const S = makeScreen(g, 0.7, 0.525, 0, 1.4, 0.292, -tilt, { mx: 0.1, my: 0.055, paint: (c, w, h, r) => {
        // three coloured frames, the innermost one hugging the screen edge
        const band = Math.min(r[0], r[1]) / 3;
        ['#ff5fa2', '#ffd166', '#2ee6d6'].forEach((col, i) => {
          const lw = band * 0.55, o = band * (2 - i) + lw / 2;
          c.strokeStyle = col; c.lineWidth = lw;
          c.strokeRect(r[0] - o, r[1] - o, r[2] + 2 * o, r[3] + 2 * o);
        });
      } });
      const mq = makeMarquee(g, 0.92, 0, 1.91, 0.524, 0);
      const st = joystick(g, col, -0.24, 1.075, 0.52); button(g, '#ffd166', 0.08, 1.09, 0.52); button(g, '#2ee6d6', 0.2, 1.09, 0.5);
      button(g, '#ffffff', -0.06, 1.1, 0.42, 0.016); button(g, '#ffffff', 0.02, 1.1, 0.42, 0.016);
      box(0.34, 0.4, 0.02, gloss(0x0c0b12, 0.25), 0, 0.5, 0.425, g);
      [-0.07, 0.07].forEach(cx => { box(0.06, 0.09, 0.01, glowMat(0xff7a3d), cx, 0.58, 0.437, g); box(0.012, 0.05, 0.012, M.black, cx, 0.58, 0.443, g); });
      box(W, 0.14, 0.02, M.black, 0, 0.07, 0.425, g);
      return { S, mq, bias: 0, anim: t => { st.rotation.z = Math.sin(t * 1.3) * 0.25; st.rotation.x = Math.cos(t * 1.1) * 0.2; } };
    },
    /* sit-down racing cockpit: platform, wrap-around side panels, bucket seat, wheel, shifter, pedals */
    experience(g, col) {
      const red = gloss(0xb3261e, 0.3);
      box(1.42, 0.12, 2.0, gloss(0x1a1a20, 0.5), 0, 0.06, 0, g);
      [-1, 1].forEach(s => box(0.02, 0.02, 2.0, glowMat(col), s * 0.715, 0.11, 0, g));
      const prof = [[-1.0, 0.12], [1.0, 0.12], [1.0, 0.42], [0.55, 0.5], [0.15, 0.78], [-0.3, 1.0], [-0.46, 2.1], [-1.0, 2.1]];
      const side = artMat(prof, (x, w, h, P) => {
        x.fillStyle = '#b3261e'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#f4f0ea'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(0, h * 0.78 - i * 34); x.lineTo(w, h * 0.92 - i * 34); x.lineTo(w, h * 0.92 - i * 34 + 14); x.lineTo(0, h * 0.78 - i * 34 + 14); x.fill(); }
        for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { x.fillStyle = (r + c) % 2 ? '#111' : '#f4f0ea'; const [a, b] = P(-0.95 + c * 0.05, 1.85 - r * 0.05); x.fillRect(a, b, 26, 26); }
        const [lx, ly] = P(0.15, 0.36); logo(x, 'TURBO CAREER', lx, ly, 64, -0.08, '#ffd166', '#2a0a06');
        x.fillStyle = '#ffffff33'; for (let i = 0; i < 6; i++) x.fillRect(40, h * 0.5 + i * 18, 200 - i * 24, 5);
      });
      [-1, 1].forEach(s => { const m = new THREE.Mesh(extrudeSide(prof, 0.06), [side, red]); m.position.x = s * 0.68; g.add(m); });
      box(1.3, 1.98, 0.5, red, 0, 1.11, -0.75, g);                       // screen housing
      box(1.38, 0.1, 0.5, gloss(0x111018), 0, 2.12, -0.74, g);          // hood
      box(1.26, 0.34, 0.12, gloss(0x111018), 0, 2.34, -0.82, g);         // marquee box
      const mq = makeMarquee(g, 1.16, 0, 2.34, -0.757, 0);
      const S = makeScreen(g, 0.88, 0.66, 0, 1.49, -0.47, -0.06, { m: 0.06, trim: col });
      const dash = box(1.3, 0.16, 0.5, gloss(0x111018), 0, 0.86, -0.28, g); dash.rotation.x = 0.28;
      const w = new THREE.Group(); w.position.set(0, 1.02, -0.02); w.rotation.x = -1.05; g.add(w);
      w.add(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.026, 12, 40), gloss(0x1a1a1a, 0.5)));
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 16), M.metal); hub.rotation.x = Math.PI / 2; w.add(hub);
      [0, 2.1, 4.2].forEach(a => { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.014), M.metal); sp.position.set(Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0); sp.rotation.z = a; w.add(sp); });
      const col2 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 10), M.black); col2.rotation.x = Math.PI / 2 - 1.05; col2.position.set(0, 0.96, -0.1); g.add(col2);
      const sh = new THREE.Group(); sh.position.set(0.42, 0.82, 0.1); g.add(sh);
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 8), M.metal); r.position.y = 0.11; sh.add(r);
      const k = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 10), gloss(0x111111)); k.position.y = 0.23; sh.add(k);
      box(0.16, 0.5, 0.16, gloss(0x111018), 0.42, 0.37, 0.1, g);
      [-0.12, 0.12].forEach(x => { const p = box(0.1, 0.03, 0.18, M.metal, x, 0.22, -0.32, g); p.rotation.x = 0.5; });
      const seatM = gloss(0x16161c, 0.55);
      box(0.52, 0.28, 0.5, gloss(0x111018), 0, 0.26, 0.55, g);
      box(0.62, 0.14, 0.56, seatM, 0, 0.47, 0.55, g);
      const back = box(0.62, 0.55, 0.14, seatM, 0, 0.78, 0.86, g); back.rotation.x = -0.22;
      box(0.06, 0.45, 0.02, gloss(0xb3261e, 0.4), -0.18, 0.78, 0.79, g).rotation.x = -0.22; box(0.06, 0.45, 0.02, gloss(0xb3261e, 0.4), 0.18, 0.78, 0.79, g).rotation.x = -0.22;
      [-1, 1].forEach(s => box(0.12, 0.3, 0.5, seatM, s * 0.33, 0.6, 0.6, g));
      return { S, mq, bias: 0, anim: t => { w.rotation.z = Math.sin(t * 0.9) * 0.7; } };
    },
    /* Japanese candy cabinet: rounded glossy white shell, big tilted screen, six-button panel, stool */
    projects(g, col) {
      const W = 1.0;
      const prof = [[-0.5, 0], [0.26, 0], [0.26, 0.58], [0.6, 0.7], [0.6, 0.79], [0.22, 0.81], [-0.02, 1.57], [-0.08, 1.66], [-0.2, 1.72], [-0.36, 1.72], [-0.47, 1.65], [-0.5, 1.52]];
      const side = artMat(prof, (x, w, h, P) => {
        x.fillStyle = '#f4f2ee'; x.fillRect(0, 0, w, h);
        const gr = x.createLinearGradient(0, h, w, 0); gr.addColorStop(0, '#2ee6d6'); gr.addColorStop(1, '#ff5fa2');
        x.strokeStyle = gr; x.lineWidth = 26; x.lineCap = 'round';
        x.beginPath(); const [a, b] = P(-0.5, 0.3), [c, d] = P(0.6, 0.62); x.moveTo(a, b); x.bezierCurveTo(w * 0.3, b, w * 0.5, d + 60, c, d); x.stroke();
        x.lineWidth = 8; x.beginPath(); x.moveTo(a, b + 40); x.bezierCurveTo(w * 0.3, b + 40, w * 0.5, d + 100, c, d + 40); x.stroke();
        const [lx, ly] = P(-0.22, 1.1); logo(x, 'ADVENTURE', lx, ly - 40, 58, 0, '#1b1530'); logo(x, 'RUN', lx, ly + 22, 58, 0, '#ff5fa2');
      }, { roughness: 0.18, envMapIntensity: 0.8 });
      g.add(new THREE.Mesh(extrudeSide(prof, W), [side, gloss(0xf4f2ee, 0.18)]));
      const tilt = Math.atan2(0.24, 0.76);
      const S = makeScreen(g, 0.8, 0.6, 0, 1.19, 0.104, -tilt, { mx: 0.07, my: 0.06, trim: col });
      box(W + 0.01, 0.06, 0.04, gloss(new THREE.Color(col).getHex(), 0.3), 0, 0.745, 0.6, g);
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.38), boxArtMat((x, w, h) => { x.fillStyle = '#1b1530'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff5fa233'; x.fillRect(0, h - 30, w, 30); }, 512, 200));
      panel.rotation.x = -Math.PI / 2 + 0.05; panel.position.set(0, 0.802, 0.41); g.add(panel);
      const st = joystick(g, '#ff5fa2', -0.26, 0.8, 0.45);
      [['#2ee6d6', 0], ['#ffd166', 1], ['#ff5fa2', 2]].forEach(([c, k]) => { button(g, c, 0.0 + k * 0.1, 0.81, 0.4 - k * 0.01); button(g, c, 0.02 + k * 0.1, 0.81, 0.5 - k * 0.01); });
      const top = box(0.86, 0.24, 0.16, gloss(0xf4f2ee, 0.2), 0, 1.85, -0.28, g);
      const mq = makeMarquee(g, 0.8, 0, 1.85, -0.198, 0);
      box(0.08, 0.12, 0.08, gloss(0xf4f2ee, 0.2), 0, 1.72, -0.28, g);
      stool(g, 0, 1.05, 0.55, 0x16161c);
      return { S, mq, bias: 0, anim: t => { st.rotation.z = Math.sin(t * 1.7) * 0.25; } };
    },
    /* cocktail table: screen faces up under glass, controls at both ends, two stools, a hanging name sign */
    skills(g, col) {
      const sideArt = boxArtMat((x, w, h) => {
        x.fillStyle = '#2a1656'; x.fillRect(0, 0, w, h);
        const cs = ['#ff5fa2', '#ffb347', '#2ee6d6', '#b49bff', '#5ec8ff'];
        for (let i = 0; i < 30; i++) { const c = cs[i % 5], bx = (rnd() * 12 | 0) * 42, by = h * 0.45 + (rnd() * 6 | 0) * 42; x.fillStyle = c; x.fillRect(bx + 3, by + 3, 36, 36); x.fillStyle = '#ffffff40'; x.fillRect(bx + 3, by + 3, 36, 6); }
        logo(x, 'BLOCK STACK', w / 2, h * 0.24, 58, 0, '#ffffff', '#120a24');
      });
      const top = gloss(0x0c0b12, 0.2);
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.66, 0.94), [sideArt, sideArt, top, top, sideArt, sideArt]);
      body.position.y = 0.36; g.add(body);
      box(0.6, 0.03, 0.88, M.metal, 0, 0.015, 0, g);
      box(0.74, 0.02, 1.02, M.black, 0, 0.7, 0, g);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.012, 1.04), new THREE.MeshStandardMaterial({ color: 0xcfe9ff, transparent: true, opacity: 0.18, roughness: 0.02, metalness: 0.3, depthWrite: false }));
      glass.position.y = 0.74; g.add(glass);
      const S = makeScreen(g, 0.56, 0.42, 0, 0.712, 0, -Math.PI / 2, { m: 0.03, trim: col });
      const st = joystick(g, col, -0.18, 0.712, 0.38); button(g, '#ff5fa2', 0.1, 0.72, 0.38); button(g, '#ffd166', 0.2, 0.72, 0.36);
      const st2 = joystick(g, '#ff5fa2', 0.18, 0.712, -0.38); button(g, col, -0.1, 0.72, -0.38); button(g, '#ffd166', -0.2, 0.72, -0.36);
      stool(g, 0, 0.88, 0.48, 0x2a1656); stool(g, 0, -0.88, 0.48, 0x2a1656);
      // hanging sign over the table
      box(0.96, 0.26, 0.03, gloss(0x0c0b12, 0.2), 0, 2.05, 0, g);
      [-0.4, 0.4].forEach(x => box(0.006, 2.2, 0.006, M.metal, x, 3.3, 0, g));
      const mq = makeMarquee(g, 0.9, 0, 2.05, 0.017, 0, true);
      return { S, mq, bias: 0.55, anim: t => { st.rotation.z = Math.sin(t * 1.4) * 0.25; st2.rotation.x = Math.cos(t * 1.2) * 0.25; } };
    },
    /* pinball table: legs, slanted playfield under glass with bumpers and flippers, backbox with the screen */
    contact(g, col) {
      const prof = [[-0.66, 0.62], [0.66, 0.62], [0.66, 0.93], [-0.66, 1.07]];
      const navy = gloss(0x0f2a4a, 0.3);
      const side = artMat(prof, (x, w, h) => {
        x.fillStyle = '#0f2a4a'; x.fillRect(0, 0, w, h);
        const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffd27a'); gr.addColorStop(1, '#ff5fa2');
        x.fillStyle = gr; x.beginPath(); x.arc(w * 0.22, h * 0.75, 260, Math.PI, 0); x.fill();
        x.strokeStyle = '#5ec8ff'; x.lineWidth = 14; for (let r = 0; r < 3; r++) { x.beginPath(); for (let i = 0; i <= w; i += 16) x.lineTo(i, h * 0.8 + r * 70 + Math.sin(i / 30 + r) * 18); x.stroke(); }
        logo(x, 'SKYLINE CALL', w * 0.62, h * 0.4, 120, 0, '#ffffff', '#08182c');
      });
      g.add(new THREE.Mesh(extrudeSide(prof, 0.72), [side, navy]));
      [[-0.32, 0.6], [0.32, 0.6], [-0.32, -0.6], [0.32, -0.6]].forEach(([x, z]) => box(0.06, 0.64, 0.06, M.metal, x, 0.32, z, g));
      const slope = Math.atan2(0.14, 1.32);
      const pf = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 1.3), boxArtMat((x, w, h) => {
        const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#120a2e'); gr.addColorStop(1, '#0f2a4a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#5ec8ff'; x.lineWidth = 8; x.beginPath(); x.arc(w / 2, 220, 210, Math.PI, 0); x.stroke();
        [['#ff5fa2', 0.3, 0.3], ['#ffd166', 0.7, 0.3], ['#2ee6d6', 0.5, 0.42]].forEach(([c, u, v]) => { x.fillStyle = c; x.globalAlpha = 0.35; x.beginPath(); x.arc(u * w, v * h, 70, 0, 6.3); x.fill(); x.globalAlpha = 1; });
        for (let i = 0; i < 5; i++) { x.fillStyle = ['#ff5fa2', '#ffd166', '#2ee6d6', '#b49bff', '#5ec8ff'][i]; x.beginPath(); x.moveTo(w * 0.2 + i * w * 0.15, h * 0.62); x.lineTo(w * 0.17 + i * w * 0.15, h * 0.66); x.lineTo(w * 0.23 + i * w * 0.15, h * 0.66); x.fill(); }
        logo(x, 'SKYLINE CALL', w / 2, h * 0.55, 52, 0, '#ffffff');
        x.fillStyle = '#ff5fa2'; [[0.08, 0.78, 0.36, 0.9], [0.92, 0.78, 0.64, 0.9]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a * w, b * h); x.lineTo(c * w, d * h); x.lineTo(a * w, d * h); x.fill(); });
      }, 512, 1024));
      pf.rotation.x = -Math.PI / 2 + slope; pf.position.set(0, 1.0, 0); g.add(pf);
      const yAt = z => 1.0 - z * Math.tan(slope);
      [[-0.13, -0.25, '#ff5fa2'], [0.13, -0.25, '#ffd166'], [0, -0.4, '#2ee6d6']].forEach(([x, z, c]) => {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.06, 20), M.metal); b.position.set(x, yAt(z) + 0.03, z); g.add(b);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 20), btnMat(c)); cap.position.set(x, yAt(z) + 0.065, z); g.add(cap);
      });
      const flips = [-1, 1].map(s => { const f = new THREE.Group(); f.position.set(s * 0.12, yAt(0.42) + 0.02, 0.42); g.add(f); const m = box(0.13, 0.03, 0.03, btnMat('#ffffff'), -s * 0.065, 0, 0, f); return f; });
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.02, 16, 12), M.metal); g.add(ball);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.32), new THREE.MeshStandardMaterial({ color: 0xcfe9ff, transparent: true, opacity: 0.12, roughness: 0.02, metalness: 0.3, depthWrite: false }));
      glass.rotation.x = -Math.PI / 2 + slope; glass.position.set(0, 1.09, 0); g.add(glass);
      box(0.74, 0.05, 0.08, M.metal, 0, 0.95, 0.64, g);                   // lockdown bar
      const pl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8), M.metal); pl2.rotation.x = Math.PI / 2; pl2.position.set(0.25, 0.83, 0.72); g.add(pl2);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 10), btnMat('#ff5fa2')); knob.position.set(0.25, 0.83, 0.79); g.add(knob);
      [-1, 1].forEach(s => { const b = button(g, '#ffd166', s * 0.365, 0.86, 0.5, 0.02); b.rotation.z = Math.PI / 2; });
      // backbox
      const bbArt = artMat([[-0.12, 0], [0.12, 0], [0.12, 0.8], [-0.12, 0.8]], (x, w, h) => { x.fillStyle = '#0f2a4a'; x.fillRect(0, 0, w, h); x.fillStyle = '#5ec8ff'; x.fillRect(0, h * 0.1, w, 10); x.fillRect(0, h * 0.85, w, 10); });
      const bb = new THREE.Mesh(extrudeSide([[-0.12, 0], [0.12, 0], [0.12, 0.8], [-0.12, 0.8]], 0.74), [bbArt, navy]); bb.position.set(0, 1.05, -0.6); g.add(bb);
      box(0.68, 0.74, 0.01, M.black, 0, 1.45, -0.475, g);
      const S = makeScreen(g, 0.6, 0.45, 0, 1.38, -0.466, 0, { m: 0.03, trim: col });
      const mq = makeMarquee(g, 0.6, 0, 1.72, -0.467, 0);
      [-1, 1].forEach(s => box(0.02, 0.8, 0.02, glowMat(col), s * 0.375, 1.45, -0.475, g));
      return { S, mq, bias: 0, anim: t => {
        flips.forEach((f, k) => { const up = Math.sin(t * 3 + k * 1.7) > 0.8; f.rotation.y = (k ? -1 : 1) * (up ? 0.5 : -0.3); });
        const bz = Math.sin(t * 0.8) * 0.4, bx = Math.sin(t * 1.3) * 0.2; ball.position.set(bx, yAt(bz) + 0.025, bz);
      } };
    }
  };

  const SCAN = document.createElement('canvas'); SCAN.width = 1024; SCAN.height = 768;
  { const x = SCAN.getContext('2d'); x.fillStyle = 'rgba(0,0,0,0.07)'; for (let y = 0; y < 768; y += 4) x.fillRect(0, y, 1024, 2);
    const g = x.createRadialGradient(512, 384, 260, 512, 384, 700); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.35)'); x.fillStyle = g; x.fillRect(0, 0, 1024, 768); }

  const cabs = [], hitboxes = [];
  const R = 9.5, CZ = 7.5;                          // arc of machines, all facing the point (0, CZ)
  CABS.forEach((def, i) => {
    const a = (i - 2) * 0.26, g = new THREE.Group();
    g.position.set(Math.sin(a) * R, 0, CZ - Math.cos(a) * R); g.rotation.y = -a * 0.9; g.scale.setScalar(SC); scene.add(g);
    const col = new THREE.Color(def.color);
    const b = BUILD[def.id](g, def.color);
    const pl = new THREE.PointLight(col, 0.25, 3, 2); pl.position.set(0, 1.3, 1.0); g.add(pl);
    g.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(g), size = bb.getSize(new THREE.Vector3()), ctr = bb.getCenter(new THREE.Vector3());
    if (def.id === 'skills') { size.y = 2.4; ctr.y = 1.2; }
    const hb = new THREE.Mesh(new THREE.BoxGeometry(size.x, Math.min(size.y, 2.6), size.z), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    hb.position.copy(ctr); hb.userData.cab = i; scene.add(hb); hitboxes.push(hb);
    cabs.push(Object.assign({ def, g, pl, anim: b.anim, bias: b.bias, page: 0, hover: 0 }, b.S, b.mq, { sw: b.S.sw * SC, sh: b.S.sh * SC }));
  });

  /* ===================== decor ===================== */
  // potted palms (low poly) in the corners and by the lounge
  function pottedPalm(px, pz, hgt) {
    const g = new THREE.Group(); g.position.set(px, 0, pz); scene.add(g);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.55, 20), new THREE.MeshStandardMaterial({ color: 0xf2ece4, roughness: 0.3, metalness: 0.1 })); pot.position.y = 0.275; g.add(pot);
    const trunkM = new THREE.MeshStandardMaterial({ color: 0x6b5140, roughness: 0.9 });
    let y = 0.5, ox = 0;
    for (let i = 0; i < 8; i++) { const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.06 - i * 0.003, 0.07 - i * 0.003, hgt / 8, 8), trunkM); ox += 0.02; seg.position.set(ox, y + hgt / 16, 0); seg.rotation.z = -0.08; g.add(seg); y += hgt / 8; }
    const leafM = new THREE.MeshStandardMaterial({ color: 0x2f8a5a, roughness: 0.6, side: THREE.DoubleSide });
    const leafG = new THREE.ConeGeometry(0.16, 1.2, 4); leafG.translate(0, 0.6, 0); leafG.scale(1, 1, 0.12);
    for (let k = 0; k < 9; k++) { const h = new THREE.Group(); h.position.set(ox, y, 0); h.rotation.y = k * 0.7; g.add(h); const l = new THREE.Mesh(leafG, leafM); l.rotation.x = 1.0 + rnd() * 0.5; h.add(l); }
  }
  pottedPalm(-(ROOM.x - 1.1), ROOM.zb + 1.0, 2.6); pottedPalm(ROOM.x - 1.1, ROOM.zb + 1.0, 2.6); pottedPalm(-(ROOM.x - 0.9), 5.8, 1.7); pottedPalm(ROOM.x - 0.9, 5.8, 1.7); pottedPalm(-7.6, ROOM.zb + 0.8, 2.0); pottedPalm(7.6, ROOM.zb + 0.8, 2.0);
  // two matching lounge corners: cream sofa, glass table
  [-1, 1].forEach(side => {
    const g = new THREE.Group(); g.position.set(side * (ROOM.x - 2.2), 0, 3.2); g.rotation.y = side * (-Math.PI / 2 + 0.25); scene.add(g);
    const sofa = new THREE.MeshStandardMaterial({ color: 0xeee6da, roughness: 0.55 });
    box(2.4, 0.4, 0.9, sofa, 0, 0.24, 0, g); box(2.4, 0.5, 0.22, sofa, 0, 0.62, -0.34, g);
    box(0.2, 0.52, 0.9, sofa, -1.2, 0.3, 0, g); box(0.2, 0.52, 0.9, sofa, 1.2, 0.3, 0, g);
    box(2.4, 0.04, 0.9, M.metal, 0, 0.03, 0, g);
    [[-0.6, 0xff5fa2], [0.6, 0x2ee6d6]].forEach(([x, c]) => { const p = box(0.42, 0.38, 0.12, new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 }), x, 0.66, -0.18, g); p.rotation.x = -0.2; });
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 0.6), new THREE.MeshStandardMaterial({ color: 0xcfe9ff, transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.2 }));
    glass.position.set(0, 0.42, 1.05); g.add(glass);
    [[-0.5, 0.8], [0.5, 0.8], [-0.5, 1.3], [0.5, 1.3]].forEach(([x, z]) => box(0.03, 0.4, 0.03, M.metal, x, 0.2, z, g));
    box(0.3, 0.04, 0.22, new THREE.MeshStandardMaterial({ color: 0xff5fa2, roughness: 0.5 }), -0.2, 0.455, 1.05, g);
    box(0.26, 0.03, 0.2, new THREE.MeshStandardMaterial({ color: 0x2ee6d6, roughness: 0.5 }), -0.18, 0.49, 1.04, g);
  });
  // left wall: the Adventure Run poster in a chrome frame
  {
    const t = new THREE.TextureLoader().load('adventure-run-poster.jpg'); t.encoding = THREE.sRGBEncoding;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.35), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
    p.position.set(-ROOM.x + 0.05, 2.2, 1.2); p.rotation.y = Math.PI / 2; scene.add(p);
    box(0.04, 1.47, 2.52, M.metal, -ROOM.x + 0.02, 2.2, 1.2);
    glow(0x2ee6d6, 3.6, 2.4, -ROOM.x + 0.03, 2.2, 1.2, Math.PI / 2, null, 0.1);
  }
  // right wall: a black glass panel with the main tools in neon script
  const hsC = document.createElement('canvas'); hsC.width = 768; hsC.height = 432;
  const hsT = new THREE.CanvasTexture(hsC); hsT.encoding = THREE.sRGBEncoding;
  function drawHighScore() {
    const x = hsC.getContext('2d');
    x.fillStyle = '#07060c'; x.fillRect(0, 0, 768, 432);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    [['Three.js', '#ff5fa2', 106], ['WebGL', '#2ee6d6', 216], ['Node.js', '#ffb347', 326]].forEach(([t, c, y]) => {
      x.font = 'italic 700 84px "Space Grotesk", sans-serif'; x.shadowColor = c; x.shadowBlur = 20; x.fillStyle = c; x.fillText(t, 384, y); x.shadowBlur = 8; x.fillStyle = '#fff'; x.globalAlpha = 0.85; x.fillText(t, 384, y); x.globalAlpha = 1; x.shadowBlur = 0;
    });
    hsT.needsUpdate = true;
  }
  {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.35), new THREE.MeshBasicMaterial({ map: hsT, toneMapped: false }));
    p.position.set(ROOM.x - 0.05, 2.2, 1.2); p.rotation.y = -Math.PI / 2; scene.add(p);
    box(0.04, 1.47, 2.52, M.metal, ROOM.x - 0.02, 2.2, 1.2);
  }

  /* ===================== screen drawing ===================== */
  const W = 1024, H = 768, PAD = 56;
  const photo = new Image(); photo.src = 'photo.jpg'; photo.onload = () => redrawFocused();
  const poster = new Image(); poster.src = 'adventure-run-poster.jpg';
  const video = document.createElement('video');
  Object.assign(video, { src: 'adventure-run.mp4', muted: true, loop: true, playsInline: true, preload: 'auto' });
  video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
  const playVideo = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
  playVideo();
  addEventListener('pointerdown', playVideo, { once: true });

  function wrap(x, text, maxW) {
    const out = [];
    text.split('\n').forEach(par => {
      let line = '';
      par.split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; });
      out.push(line);
    });
    return out;
  }
  // write a paragraph inside a box, shrinking the type if it does not fit
  function para(x, text, x0, y0, w, h, size, color, weight) {
    let s = size, lines, lh;
    for (;;) { x.font = `${weight || 400} ${s}px Rubik, sans-serif`; lines = wrap(x, text, w); lh = s * 1.38; if (lines.length * lh <= h || s <= 18) break; s -= 1; }
    x.fillStyle = color || '#ece8ff'; x.textBaseline = 'top';
    lines.forEach((ln, i) => x.fillText(ln, x0, y0 + i * lh));
    return y0 + lines.length * lh;
  }
  function bg(x, col) {
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e0b1d'); g.addColorStop(1, '#17102c');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const r = x.createRadialGradient(W, 0, 0, W, 0, 700); r.addColorStop(0, col + '30'); r.addColorStop(1, col + '00');
    x.fillStyle = r; x.fillRect(0, 0, W, H);
  }
  function head(x, text, col, cab) {
    x.textBaseline = 'top'; let s = 56; x.font = `italic 700 ${s}px "Space Grotesk", sans-serif`;
    while (x.measureText(text).width > W - PAD * 2 - 140 && s > 30) { s -= 2; x.font = `italic 700 ${s}px "Space Grotesk", sans-serif`; }
    x.fillStyle = '#ffffff'; x.shadowColor = col; x.shadowBlur = 16; x.fillText(text, PAD, 48); x.shadowBlur = 0;
    const g = x.createLinearGradient(PAD, 0, W - PAD, 0); g.addColorStop(0, col); g.addColorStop(1, col + '00');
    x.fillStyle = g; x.fillRect(PAD, 120, W - PAD * 2, 3);
    if (cab && cab.def.pages > 1) { x.font = '500 30px Rubik, sans-serif'; x.textAlign = 'right'; x.fillStyle = '#ffffff99'; x.fillText(`${cab.page + 1} / ${cab.def.pages}`, W - PAD, 62); x.textAlign = 'left'; }
  }
  function finish(x) { x.drawImage(SCAN, 0, 0); }
  function roundRect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function bullets(x, items, x0, y0, w, size, col, gap) {
    let y = y0;
    items.forEach(it => { x.fillStyle = col; x.fillRect(x0, y + size * 0.45, 14, 14); y = para(x, it, x0 + 34, y, w - 34, 400, size, '#ece8ff') + (gap || 12); });
    return y;
  }
  function chips(x, items, x0, y0, w, col, size, fill) {
    let cx = x0, cy = y0; const hh = size * 1.6, gap = size * 0.4;
    x.font = `500 ${size}px Rubik, sans-serif`; x.textBaseline = 'top';
    items.forEach(tg => {
      const tw = x.measureText(tg).width + size * 1.2;
      if (cx + tw > x0 + w && cx > x0) { cx = x0; cy += hh + gap; }
      roundRect(x, cx, cy, tw, hh, 10); x.fillStyle = fill || '#1d1640'; x.fill(); x.strokeStyle = col; x.lineWidth = 2; x.stroke();
      x.fillStyle = '#fff'; x.fillText(tg, cx + size * 0.6, cy + size * 0.3); cx += tw + gap;
    });
    return cy + hh;
  }
  function drawVideoInto(x, a, b, w, h) {
    x.fillStyle = '#000'; x.fillRect(a, b, w, h);
    if (video.readyState >= 2) x.drawImage(video, a, b, w, h);
    else if (poster.complete && poster.naturalWidth) x.drawImage(poster, a, b, w, h);
  }

  const BODY = document.createElement('canvas'); BODY.width = W; BODY.height = H;
  const DRAW = {
    about(x, c, col) {
      const T = L().about;
      if (c.page === 0) {
        head(x, L().names.about, col, c);
        const ps = 340;
        x.fillStyle = col; x.fillRect(PAD - 8, 164 - 8, ps + 16, ps + 16);
        if (photo.complete && photo.naturalWidth) { const s = Math.min(photo.naturalWidth, photo.naturalHeight); x.drawImage(photo, (photo.naturalWidth - s) / 2, 0, s, s, PAD, 164, ps, ps); }
        const tx = PAD + ps + 44, tw = W - PAD - tx;
        x.font = '700 46px "Space Grotesk", Rubik, sans-serif'; x.fillStyle = '#fff'; x.textBaseline = 'top';
        const nl = wrap(x, T.name, tw); nl.forEach((l, i) => x.fillText(l, tx, 160 + i * 52));
        const yr = 160 + nl.length * 52 + 6;
        x.font = '500 31px "Space Grotesk", sans-serif'; x.fillStyle = col; x.fillText(T.role, tx, yr);
        const yb = para(x, T.text, tx, yr + 58, tw, H - 40 - (yr + 58), 30, '#ece8ff');
        return Math.max(yb, 164 + ps + 8);
      } else {
        head(x, T.t2, col, c);
        const y = para(x, T.text2, PAD, 160, W - PAD * 2, 260, 31, '#ece8ff');
        return bullets(x, T.facts, PAD, y + 40, W - PAD * 2, 30, col, 10);
      }
    },
    projects(x, c, col) {
      const T = L().projects;
      head(x, 'ADVENTURE RUN', col, c);
      if (c.page === 0) {
        drawVideoInto(x, PAD, 150, W - PAD * 2, (W - PAD * 2) * 9 / 16);
        x.strokeStyle = col; x.lineWidth = 4; x.strokeRect(PAD, 150, W - PAD * 2, (W - PAD * 2) * 9 / 16);
        x.font = '500 28px "Space Grotesk", sans-serif'; x.fillStyle = '#ffffffcc'; x.textBaseline = 'top'; x.fillText('▶ ' + T.caption, PAD, 150 + (W - PAD * 2) * 9 / 16 + 18);
        return H;
      } else if (c.page === 1) {
        const y = para(x, T.desc, PAD, 156, W - PAD * 2, 220, 31, '#ece8ff');
        return bullets(x, T.bullets, PAD, y + 34, W - PAD * 2, 30, col, 12);
      } else {
        x.font = '500 30px "Space Grotesk", sans-serif'; x.fillStyle = col; x.textBaseline = 'top'; x.fillText(T.t3, PAD, 150);
        let cy = chips(x, ['Three.js', 'WebGL', 'MagicaVoxel', 'Node.js', 'Express', 'SQLite', 'JWT', 'bcrypt', 'Render'], PAD, 200, W - PAD * 2, col, 30);
        cy += 110;
        [[T.live, 'adventure-run.onrender.com'], [T.src, 'github.com/civcivykm/adventure_run']].forEach(([a, b]) => {
          x.font = '500 28px "Space Grotesk", sans-serif'; x.fillStyle = col; x.fillText(a, PAD, cy);
          x.font = '500 32px Rubik, sans-serif'; x.fillStyle = '#fff'; x.fillText(b, PAD, cy + 40); cy += 110;
        });
        return cy - 30;
      }
    },
    experience(x, c, col) {
      head(x, L().names.experience, col, c);
      const items = L().experience.slice(c.page * 2, c.page * 2 + 2);
      items.forEach((e, k) => {
        const y = 154 + k * 296;
        x.fillStyle = col; x.fillRect(PAD, y + 6, 6, 250);
        x.textBaseline = 'top'; x.font = '500 30px "Space Grotesk", sans-serif'; x.fillStyle = col; x.fillText(e[0], PAD + 30, y);
        x.font = '700 38px "Space Grotesk", Rubik, sans-serif'; x.fillStyle = '#fff'; x.fillText(e[1], PAD + 30, y + 44);
        x.font = '500 28px Rubik, sans-serif'; x.fillStyle = '#c9c0ea'; x.fillText(e[2], PAD + 30, y + 96);
        para(x, e[3], PAD + 30, y + 144, W - PAD * 2 - 30, 116, 26, '#ece8ff');
      });
      return 154 + (items.length - 1) * 296 + 262;
    },
    skills(x, c, col) {
      head(x, L().names.skills, col, c);
      L().skills.forEach(([t, items], k) => {
        const a = PAD + (k % 2) * 466, b = 152 + (k >> 1) * 290, w = 446, h = 270;
        roundRect(x, a, b, w, h, 16); x.fillStyle = '#150f30'; x.fill(); x.strokeStyle = col; x.lineWidth = 3; x.stroke();
        x.textBaseline = 'top'; x.font = '500 32px "Space Grotesk", sans-serif'; x.fillStyle = col; x.fillText(t, a + 24, b + 20);
        chips(x, items, a + 24, b + 76, w - 48, col, 25, '#211a46');
      });
      return H;
    },
    contact(x, c, col) {
      const T = L().contact;
      head(x, T.title, col, c);
      const y = para(x, T.text, PAD, 156, W - PAD * 2, 170, 29, '#ece8ff');
      T.rows.forEach(([a, b], k) => {
        const yy = Math.max(y + 26, 330) + k * 92;
        roundRect(x, PAD, yy, W - PAD * 2, 76, 14); x.fillStyle = '#150f30'; x.fill(); x.strokeStyle = col; x.lineWidth = 2; x.stroke();
        x.textBaseline = 'middle'; x.font = '500 30px "Space Grotesk", sans-serif'; x.fillStyle = col; x.fillText(a, PAD + 26, yy + 38);
        x.font = '500 30px Rubik, sans-serif'; x.fillStyle = '#fff'; x.textAlign = 'right'; x.fillText(b, W - PAD - 26, yy + 38); x.textAlign = 'left';
      });
      return Math.max(y + 26, 330) + T.rows.length * 92;
    }
  };
  function drawContent(c) {
    const x = c.contentC.getContext('2d'), col = c.def.color, t = BODY.getContext('2d');
    t.clearRect(0, 0, W, H);
    const bottom = Math.min(H, DRAW[c.def.id](t, c, col) || H), top = 136, room = H - 40 - top;
    const off = Math.max(0, Math.round((room - (bottom - top)) / 2));
    bg(x, col);
    x.drawImage(BODY, 0, 0, W, top, 0, 0, W, top);
    x.drawImage(BODY, 0, top, W, H - top, 0, top + off, W, H - top);
    finish(x);
    c.contentT.needsUpdate = true;
  }
  // idle "attract mode": title, little pixel sprites and a blinking prompt
  function drawAttract(c, t) {
    const x = c.attractC.getContext('2d'), col = c.def.color;
    x.save(); x.scale(0.5, 0.5);
    if (c.def.id === 'projects') { drawVideoInto(x, 0, 0, W, H); x.fillStyle = 'rgba(14,11,29,0.5)'; x.fillRect(0, 0, W, H); }
    else {
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120c26'); g.addColorStop(0.7, '#2a1440'); g.addColorStop(1, col);
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = col; x.lineWidth = 2;
      for (let i = 0; i < 7; i++) { const yy = 560 + ((i * 40 + t * 30) % 280); x.globalAlpha = Math.max(0, (yy - 540) / 300 * 0.6); x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); }
      x.globalAlpha = 1;
    }
    const name = L().names[c.def.id];
    x.textAlign = 'center'; x.textBaseline = 'middle';
    let s = 112; x.font = `italic 700 ${s}px "Space Grotesk", sans-serif`;
    while (x.measureText(name).width > W - 120) { s -= 4; x.font = `italic 700 ${s}px "Space Grotesk", sans-serif`; }
    x.fillStyle = '#fff'; x.shadowColor = col; x.shadowBlur = 30; x.fillText(name, W / 2, 320); x.shadowBlur = 0;
    x.globalAlpha = 0.55 + Math.sin(t * 3) * 0.45; x.font = '600 52px Rubik, sans-serif'; if ('letterSpacing' in x) x.letterSpacing = '12px';
    x.fillText(isTouch ? L().pressTouch : L().press, W / 2, 450); if ('letterSpacing' in x) x.letterSpacing = '0px'; x.globalAlpha = 1;
    x.textAlign = 'left';
    finish(x); x.restore();
    c.attractT.needsUpdate = true;
  }
  function drawMarquee(c) {
    const x = c.mqC.getContext('2d'), col = c.def.color, name = L().names[c.def.id];
    const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#1b1530'); g.addColorStop(1, '#09080f');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 256);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    let s = 120; x.font = `italic 700 ${s}px "Space Grotesk", sans-serif`; while (x.measureText(name).width > 900) { s -= 4; x.font = `italic 700 ${s}px "Space Grotesk", sans-serif`; }
    x.shadowColor = col; x.shadowBlur = 24; x.fillStyle = '#fff'; x.fillText(name, 512, 124); x.shadowBlur = 0;
    const u = x.createLinearGradient(262, 0, 762, 0); u.addColorStop(0, col + '00'); u.addColorStop(0.5, col); u.addColorStop(1, col + '00');
    x.fillStyle = u; x.fillRect(262, 206, 500, 5);
    x.textAlign = 'left';
    c.mqT.needsUpdate = true;
  }

  /* ===================== camera, focus, UI ===================== */
  const dock = document.getElementById('dock'), fbar = document.getElementById('fbar'), pgEl = document.getElementById('pg'), flinks = document.getElementById('flinks');
  let mode = 'overview', focusI = -1, hoverI = -1, fly = null;
  const camPos = new THREE.Vector3(), camTarget = new THREE.Vector3();
  const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

  let panX = 0;
  const PAN_MAX = 4.4;
  function overviewPose() {
    const vf = THREE.MathUtils.degToRad(camera.fov), hh = Math.atan(Math.tan(vf / 2) * camera.aspect);
    // on a phone the row does not fit: show about three machines and let the visitor swipe sideways
    const portrait = camera.aspect < 0.8;
    const d = portrait ? 2.8 / Math.tan(hh) : Math.max(7.4, 6.2 / Math.tan(hh));
    const px = portrait ? panX : 0;
    return { pos: new THREE.Vector3(px, 1.8 + d * (portrait ? 0.05 : 0.09), -1.2 + d), target: new THREE.Vector3(px, 1.15, -1.2) };
  }
  function focusPose(i) {
    const c = cabs[i];
    c.screen.updateWorldMatrix(true, false);
    const p = c.screen.getWorldPosition(new THREE.Vector3());
    const n = tmpV.set(0, 0, 1).applyQuaternion(c.screen.getWorldQuaternion(tmpQ)).clone();
    if (c.bias) n.addScaledVector(new THREE.Vector3(0, 0, 1).applyQuaternion(c.g.quaternion), c.bias).normalize();
    const SW = c.sw, SH = c.sh;
    const vf = THREE.MathUtils.degToRad(camera.fov), tv = Math.tan(vf / 2);
    const bottomUi = isTouch || innerWidth < 700 ? 1.35 : 1.3;
    const d = Math.max((SH / 2) / tv * bottomUi, (SW / 2) / (tv * camera.aspect) * 1.16);
    return { pos: p.clone().addScaledVector(n, d).add(new THREE.Vector3(0, camera.aspect < 0.8 || c.bias ? 0 : d * 0.05, 0)), target: p.clone().add(new THREE.Vector3(0, -0.02 * d, 0)) };
  }
  function flyTo(pose, dur) {
    fly = { p0: camPos.clone(), t0: camTarget.clone(), p1: pose.pos, t1: pose.target, start: performance.now(), dur: dur || 1000 };
  }
  function renderDock() {
    dock.innerHTML = '';
    cabs.forEach((c, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'gbtn' + (i === focusI ? ' on' : '');
      b.style.setProperty('--c', c.def.color);
      b.innerHTML = '<i></i><span></span><b></b>';
      b.querySelector('span').textContent = L().short[c.def.id];
      b.querySelector('b').textContent = L().short[c.def.id].slice(0, 3);
      b.setAttribute('aria-label', L().short[c.def.id]);
      b.addEventListener('click', () => focusOn(i));
      dock.appendChild(b);
    });
  }
  function renderFbar() {
    const c = cabs[focusI];
    pgEl.textContent = `${c.page + 1} / ${c.def.pages}`;
    const multi = c.def.pages > 1;
    ['prevBtn', 'nextBtn'].forEach(id => { document.getElementById(id).hidden = !multi; });
    pgEl.hidden = !multi; fbar.querySelector('.sep').hidden = !multi && !c.def.links.length;
    flinks.innerHTML = '';
    if (innerWidth < 700) {   // the screen text is small on phones: offer the same section on the page
      const r = document.createElement('button'); r.type = 'button'; r.className = 'gbtn'; r.textContent = L().read;
      r.addEventListener('click', () => APP.showSite({ about: 'home', experience: 's-experience', projects: 's-projects', skills: 's-skills', contact: 's-contact' }[c.def.id]));
      flinks.appendChild(r);
    }
    c.def.links.forEach(k => {
      const a = document.createElement('a'); a.className = 'gbtn pri'; a.textContent = L().links[k]; a.href = LINKS[k]();
      if (k !== 'mail') { a.target = '_blank'; a.rel = 'noopener'; }
      flinks.appendChild(a);
    });
  }
  function focusOn(i) {
    if (focusI >= 0 && focusI !== i) unfocusScreen(cabs[focusI]);
    focusI = i; mode = 'focus';
    const c = cabs[i];
    drawContent(c); c.screenMat.map = c.contentT; c.screenMat.needsUpdate = true;
    if (c.def.id === 'projects') playVideo();
    flyTo(focusPose(i), 1100);
    dock.hidden = true; fbar.hidden = false; renderFbar(); setHover(-1);
    document.getElementById('backBtn').focus({ preventScroll: true });
  }
  function unfocusScreen(c) { c.screenMat.map = c.attractT; c.screenMat.needsUpdate = true; }
  function back() {
    if (focusI < 0) return;
    unfocusScreen(cabs[focusI]);
    const last = focusI; focusI = -1; mode = 'overview';
    panX = Math.max(-PAN_MAX, Math.min(PAN_MAX, cabs[last].g.position.x));
    flyTo(overviewPose(), 1000);
    fbar.hidden = true; dock.hidden = false; renderDock();
    const btn = dock.children[last]; if (btn) btn.focus({ preventScroll: true });
  }
  function turnPage(d) {
    if (focusI < 0) return;
    const c = cabs[focusI]; if (c.def.pages < 2) return;
    c.page = (c.page + d + c.def.pages) % c.def.pages;
    drawContent(c); renderFbar();
  }
  function redrawFocused() { if (focusI >= 0) drawContent(cabs[focusI]); }
  document.getElementById('backBtn').addEventListener('click', back);
  document.getElementById('prevBtn').addEventListener('click', () => turnPage(-1));
  document.getElementById('nextBtn').addEventListener('click', () => turnPage(1));
  addEventListener('keydown', e => {
    if (document.body.classList.contains('site')) return;
    if (e.key === 'Escape') back();
    else if (mode === 'focus' && e.key === 'ArrowRight') turnPage(1);
    else if (mode === 'focus' && e.key === 'ArrowLeft') turnPage(-1);
    else if (/^[1-5]$/.test(e.key)) focusOn(+e.key - 1);
  });

  // pointer: hover highlight, click to focus, parallax in the overview
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(hitboxes, false);
    return h.length ? h[0].object.userData.cab : -1;
  }
  function setHover(i) { hoverI = i; canvas.style.cursor = i >= 0 ? 'pointer' : ''; }
  let drag = null, dragged = false;
  canvas.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { drag = { x: e.clientX, x0: e.clientX, id: e.pointerId }; dragged = false; } });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') {
      pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1;
      const i = pick(e); setHover(i >= 0 && i !== focusI ? i : -1);
    } else if (drag && e.pointerId === drag.id && mode === 'overview' && !fly && camera.aspect < 0.8) {
      const dx = e.clientX - drag.x; drag.x = e.clientX;
      if (Math.abs(e.clientX - drag.x0) > 8) dragged = true;
      const d = camPos.distanceTo(camTarget), hh = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect);
      panX = Math.max(-PAN_MAX, Math.min(PAN_MAX, panX - dx * (2 * d * Math.tan(hh)) / innerWidth));
      camPos.x = camTarget.x = panX;
    }
  });
  const endDrag = () => { drag = null; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => setHover(-1));
  canvas.addEventListener('click', e => { if (dragged) { dragged = false; return; } const i = pick(e); if (i >= 0 && i !== focusI) focusOn(i); });

  /* ===================== language, site switching ===================== */
  function relabel() {
    if (isTouch) document.getElementById('hint').textContent = L().hintTouch;
    ARTS.forEach(f => f()); cabs.forEach(drawMarquee); drawNeonSign(); drawHighScore(); renderDock();
    if (focusI >= 0) { drawContent(cabs[focusI]); renderFbar(); }
  }
  APP.onLang(relabel);
  APP.onSite = () => { video.pause(); };
  APP.onGame = () => { playVideo(); resize(); };

  /* ===================== loop ===================== */
  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight; camera.fov = camera.aspect < 0.8 ? 58 : 50; camera.updateProjectionMatrix();
    if (!fly) { const p = mode === 'focus' ? focusPose(focusI) : overviewPose(); camPos.copy(p.pos); camTarget.copy(p.target); }
    else { fly.p1 = (mode === 'focus' ? focusPose(focusI) : overviewPose()).pos; }
  }
  addEventListener('resize', resize);
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clock = new THREE.Clock();
  let lastAttract = 0, lastVideo = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (document.body.classList.contains('site')) return;
    const t = clock.getElapsedTime(), now = performance.now();
    // camera
    if (fly) {
      const k = Math.min(1, (now - fly.start) / fly.dur), e = ease(k);
      camPos.lerpVectors(fly.p0, fly.p1, e); camPos.y += Math.sin(k * Math.PI) * 0.35;
      camTarget.lerpVectors(fly.t0, fly.t1, e);
      if (k >= 1) fly = null;
    }
    pointer.sx += (pointer.x - pointer.sx) * 0.05; pointer.sy += (pointer.y - pointer.sy) * 0.05;
    const par = mode === 'overview' && !fly ? 1 : 0;
    camera.position.set(camPos.x + pointer.sx * 0.35 * par, camPos.y - pointer.sy * 0.15 * par, camPos.z);
    camera.lookAt(camTarget);
    // cabinets: hover glow, joystick wiggle
    cabs.forEach((c, i) => {
      const target = i === hoverI ? 1 : 0; c.hover += (target - c.hover) * 0.15;
      c.pl.intensity = 0.25 + c.hover * 0.7;
      c.mqMat.color.setScalar(0.78 + c.hover * 0.22 + Math.sin(t * 3 + i) * 0.02);
      if (i !== focusI) c.anim(t + i);
    });
    // screens: idle animation at ~8 fps, the playing video at ~30 fps
    if (now - lastAttract > 120) { lastAttract = now; cabs.forEach((c, i) => { if (i !== focusI) drawAttract(c, t); }); }
    if (focusI >= 0 && cabs[focusI].def.id === 'projects' && cabs[focusI].page === 0 && now - lastVideo > 33) { lastVideo = now; drawContent(cabs[focusI]); }
    renderer.render(scene, camera);
  }
  resize();
  relabel();
  frame();
  // canvas text needs the web fonts; redraw everything once they are in
  if (document.fonts && document.fonts.load) {
    Promise.all(['italic 700 40px "Space Grotesk"', '500 40px "Space Grotesk"', '400 20px Rubik', '500 20px Rubik', '700 40px "Space Grotesk"'].map(f => document.fonts.load(f).catch(() => {}))).then(relabel);
  }
  window.__arcade = { cabs, camera, focusOn, back, turnPage, get mode() { return mode; } };
})();
