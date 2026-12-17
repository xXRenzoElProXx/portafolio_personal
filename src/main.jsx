import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import '@fontsource-variable/sora';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/jetbrains-mono';
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/solid.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';
import './styles.css';

const routes = [
  { id: 'inicio', label: 'Inicio', href: '/' },
  { id: 'sobre-mi', label: 'Sobre mí', href: '/sobre-mi' },
  { id: 'proyectos', label: 'Proyectos', href: '/proyectos' },
  { id: 'trayectoria', label: 'Trayectoria', href: '/trayectoria' },
  { id: 'contacto', label: 'Contacto', href: '/contacto' },
];

const projects = [
  { name: 'Experiencia OTC', type: 'Experiencia profesional · ZHI SAC', description: 'Soporte de TI y gestión técnica en Oficina Técnica, contribuyendo a las actividades del área y al trabajo coordinado del equipo.', stack: ['Soporte de TI', 'Gestión técnica', 'Microsoft Office'], color: 'blue', icon: 'workflow' },
  { name: 'ReportaLab', type: 'Proyecto full stack · Portafolio', description: 'Aplicación web para reportar fallas en equipos mediante códigos QR. Permite seguimiento público de incidencias y gestión privada para técnicos y administradores.', stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT'], color: 'gold', icon: 'workflow', featured: true, url: 'https://reportalab-demo.onrender.com/panel', repository: 'https://github.com/xXRenzoElProXx/reportalab', profile: 'https://github.com/xXRenzoElProXx', details: ['Reportes públicos asociados a equipos y ubicaciones.', 'Seguimiento privado y público de incidencias por código.', 'Autenticación por cookies y roles para técnicos y administradores.', 'API REST con validación, SQL parametrizado y PostgreSQL.'] },
];

const skills = [
  { name: 'JavaScript', group: 'Lenguajes', level: 'Intermedio' }, { name: 'Java', group: 'Lenguajes', level: 'Intermedio' },
  { name: 'C++', group: 'Lenguajes', level: 'Intermedio' }, { name: 'React', group: 'Frontend', level: 'Intermedio' },
  { name: 'HTML', group: 'Frontend', level: 'Intermedio' }, { name: 'CSS', group: 'Frontend', level: 'Intermedio' },
  { name: 'Bootstrap', group: 'Frontend', level: 'Intermedio' }, { name: 'Tailwind CSS', group: 'Frontend', level: 'Intermedio' },
  { name: 'MySQL', group: 'Datos', level: 'Intermedio' }, { name: 'SQL Server', group: 'Datos', level: 'Intermedio' },
];

const certificates = [
  { name: 'USIL English Competency Course', detail: 'Inglés · 77 horas · 2026', category: 'Inglés', url: 'https://drive.google.com/file/d/1OJ-s04cqIvF7-lWzymirl0SZOlDxnOho/view?usp=sharing' },
  { name: 'Prácticas preprofesionales', detail: 'ZWEI · Experiencia laboral · 2025', category: 'Experiencia', url: 'https://drive.google.com/file/d/1HjXaf9MRf7Xxktdnpk4DQ5yZ0m-2x5yo/view?usp=sharing' },
  { name: 'Cisco CCNA: Introducción a las redes', detail: 'Cisco · Redes · 2025', category: 'Redes', url: 'https://drive.google.com/file/d/1NRrF49s53f4bfZv8zvOjGpgs4vA2s-YI/view?usp=sharing' },
  { name: 'BCP Hackathon - Tercera Edición', detail: 'Hackatón · BCP · 2026', category: 'Hackatones', url: 'https://drive.google.com/file/d/11WL6UlW23EEAcz3VLC_VyqgwXu64tVXW/view?usp=sharing' },
  { name: 'Hult Prize OnCampus - Banky Ingeco', detail: 'Hackatón · 2025', category: 'Hackatones', url: 'https://drive.google.com/file/d/1EbzA6PxiJgd7QHPbOqUg9ADsjF9iQ5tA/view?usp=sharing' },
  { name: 'RIMAC Hackathon: Healthcare and Data', detail: 'Hackatón · 2025', category: 'Hackatones', url: 'https://drive.google.com/file/d/1jLka1IXyp7YizomYh1FQKvWX2F9kjv5e/view?usp=sharing' },
  { name: 'Diseño y Desarrollo Web con Bootstrap', detail: 'SISE · 2023', category: 'Desarrollo web', url: 'https://drive.google.com/file/d/1r5YJhhf7knaLQPW81Rnot4URGQOqoq_8/view?usp=sharing' },
  { name: 'WordPress para los negocios', detail: 'SISE · 2023', category: 'Desarrollo web', url: 'https://drive.google.com/file/d/1ic0xrJU3KiP5eL99PgeZn5-HYbcscrun/view?usp=sharing' },
  { name: 'Diseño Web', detail: 'SISE · 72 horas · 2023', category: 'Desarrollo web', url: 'https://drive.google.com/file/d/1XKZW0_ZdWQY42K1eshfZYVK8aSjfGYFT/view?usp=sharing' },
  { name: 'HTML5 Responsive', detail: 'SISE · 2023', category: 'Desarrollo web', url: 'https://drive.google.com/file/d/1hFRrS6DxmFIrIPzCznPzKWuDitvxv28z/view?usp=sharing' },
];

const pdf = '/assets/CV_Renzo_Crisanto_Profesional.pdf';

const EMAIL = 'renzocrisanto2023@gmail.com';
const PHONE = '+51 938 755 228';
const WHATSAPP = 'https://wa.me/51938755228';
const studyYears = Math.max(1, new Date().getFullYear() - 2022);
const stats = [
  { icon: 'graduation', value: studyYears, label: 'años de formación en la USIL' },
  { icon: 'award', value: certificates.length, label: 'cursos y certificaciones' },
  { icon: 'layers', value: skills.length, label: 'tecnologías en mi stack' },
  { icon: 'briefcase', value: 5, label: 'meses en Oficina Técnica (ZHI)' },
];
const journey = [
  { year: '2022', icon: 'graduation', title: 'Ingreso a la USIL', text: 'Inicio de Ingeniería de Software en La Molina, Lima.' },
  { year: '2023', icon: 'code', title: 'Base web en SISE', text: 'Bootstrap, HTML5 responsive, diseño web y WordPress.' },
  { year: '2024', icon: 'layers', title: 'Stack moderno en Certus', text: 'Desarrollo web, JavaScript y React.' },
  { year: '2025', icon: 'briefcase', title: 'Oficina Técnica en ZHI', text: 'Soporte de TI y gestión técnica, de agosto a diciembre.' },
];
const stackIcons = { Lenguajes: 'terminal', Frontend: 'layers', Datos: 'database' };
const stackGroups = Object.keys(stackIcons).map((name) => ({ name, icon: stackIcons[name], items: skills.filter((x) => x.group === name) }));

const faIcons = { house: 'house', user: 'user', folder: 'folder-open', route: 'route', sun: 'sun', moon: 'moon', search: 'magnifying-glass', copy: 'copy', clock: 'clock', graduation: 'graduation-cap', briefcase: 'briefcase', award: 'award', database: 'database', paper: 'paper-plane', whatsapp: 'whatsapp', arrow: 'arrow-right', arrowRight: 'arrow-right', code: 'code', workflow: 'diagram-project', calendar: 'calendar-days', sliders: 'sliders', layers: 'layer-group', activity: 'hand-holding-heart', mail: 'envelope', phone: 'phone', pin: 'location-dot', github: 'github', linkedin: 'linkedin-in', menu: 'bars', close: 'xmark', check: 'check', download: 'download', globe: 'globe', terminal: 'terminal', file: 'file-lines', lock: 'lock' };

function Icon({ name, size = 20 }) {
  const brand = name === 'github' || name === 'linkedin' || name === 'whatsapp';
  return <i aria-hidden="true" className={`${brand ? 'fa-brands' : 'fa-solid'} fa-${faIcons[name] || 'code'}${name === 'arrow' ? ' ico-diag' : ''}`} style={{ fontSize: size * .8, rotate: name === 'arrow' ? '-45deg' : undefined }} />;
}

const fx = { y: 0, scrolling: false };

function AmbientParticles() {
  useEffect(() => {
    const canvas = document.querySelector('.ambient-particles');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;
    const ptr = { x: -9999, y: -9999, nx: 0, ny: 0 };
    const buckets = Array.from({ length: 12 }, () => []);
    let raf = 0, w = 0, h = 0, ps = [], base = '255,255,255', warm = '242,184,75', k = 1, glow = {};
    const t0 = performance.now();
    let last = t0;
    const sprite = (rgb) => {
      const s = 64, c = document.createElement('canvas'); c.width = s; c.height = s;
      const g = c.getContext('2d'), r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.3, `rgba(${rgb},.5)`); r.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = r; g.fillRect(0, 0, s, s);
      return c;
    };
    const colors = () => {
      const cs = getComputedStyle(document.documentElement);
      base = cs.getPropertyValue('--p1').trim() || base; warm = cs.getPropertyValue('--p2').trim() || warm; k = parseFloat(cs.getPropertyValue('--pa')) || 1;
      glow = { base: sprite(base), warm: sprite(warm) };
    };
    const init = () => {
      const n = Math.min(w < 700 ? 36 : 80, Math.max(28, Math.floor((w * h) / 20000)));
      ps = Array.from({ length: n }, (_, i) => {
        const z = i % 5 === 0 ? 1 : i % 5 < 3 ? .62 : .32;
        return { x: Math.random() * w, y: Math.random() * h, z, vx: (Math.random() - .5) * .14, vy: -(.05 + Math.random() * .17) * (.5 + z), r: (.8 + Math.random() * 1.3) * (.55 + z * .6), ph: Math.random() * 6.283, sp: .5 + Math.random() * 1.3, warm: i % 4 === 0, rx: 0, ry: 0 };
      });
    };
    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(d, 0, 0, d, 0, 0); init();
    };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (now - last < (fx.scrolling ? 33 : 21)) return;
      const dt = Math.min(48, Math.max(0, now - last)) / 16.67; last = now;
      const t = (now - t0) / 1000, speed = 1, H = h + 60;
      const tx = ptr.x < -999 ? 0 : ptr.x / w - .5, ty = ptr.y < -999 ? 0 : ptr.y / h - .5;
      ptr.nx += (tx - ptr.nx) * .06; ptr.ny += (ty - ptr.ny) * .06;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += (p.vx + Math.sin(t * p.sp * .5 + p.ph) * .05) * dt * speed;
        p.y += p.vy * dt * speed;
        if (p.y < -30) { p.y += H; p.x = Math.random() * w; }
        if (p.x < -30) p.x = w + 30; else if (p.x > w + 30) p.x = -30;
        let y = p.y - fx.y * p.z * .22;
        y = (((y + 30) % H) + H) % H - 30;
        let x = p.x;
        x -= ptr.nx * p.z * 36; y -= ptr.ny * p.z * 26;
        const dx = x - ptr.x, dy = y - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < 12100 && d2 > 0) { const d = Math.sqrt(d2), f = ((110 - d) / 110) * 26; x += (dx / d) * f; y += (dy / d) * f; }
        p.rx = x; p.ry = y;
      }
      for (const b of buckets) b.length = 0;
      for (let i = 0; i < ps.length; i++) {
        const a = ps[i];
        if (a.z < .6) continue;
        for (let j = i + 1; j < ps.length; j++) {
          const b = ps[j];
          if (b.z < .6) continue;
          const dx = a.rx - b.rx, dy = a.ry - b.ry, d2 = dx * dx + dy * dy;
          if (d2 < 15625) buckets[(a.warm ? 4 : 0) + Math.min(3, Math.floor((1 - Math.sqrt(d2) / 125) * 4))].push(a.rx, a.ry, b.rx, b.ry);
        }
        const dx = a.rx - ptr.x, dy = a.ry - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < 32400) buckets[8 + Math.min(3, Math.floor((1 - Math.sqrt(d2) / 180) * 4))].push(a.rx, a.ry, ptr.x, ptr.y);
      }
      ctx.lineWidth = .7;
      for (let bi = 0; bi < 12; bi++) {
        const arr = buckets[bi];
        if (!arr.length) continue;
        const lvl = bi % 4;
        ctx.strokeStyle = `rgba(${bi < 4 ? base : warm},${bi < 8 ? (.14 * k * (lvl + .5)) / 4 : (.4 * (lvl + .5)) / 4})`;
        ctx.beginPath();
        for (let q = 0; q < arr.length; q += 4) { ctx.moveTo(arr[q], arr[q + 1]); ctx.lineTo(arr[q + 2], arr[q + 3]); }
        ctx.stroke();
      }
      for (const p of ps) {
        const tw = .55 + .45 * Math.sin(t * p.sp + p.ph), a = Math.min(1, (.38 + .72 * p.z) * tw * Math.min(k, 1.4)), size = p.r * (p.z > .9 ? 14 : 8.5), spr = p.warm ? glow.warm : glow.base;
        ctx.globalAlpha = a * .9;
        ctx.drawImage(spr, p.rx - size / 2, p.ry - size / 2, size, size);
        if (p.z > .6) { const c = p.r * 3.4; ctx.globalAlpha = a; ctx.drawImage(spr, p.rx - c / 2, p.ry - c / 2, c, c); }
      }
      ctx.globalAlpha = 1;
    };
    const move = (e) => { if (e.pointerType && e.pointerType !== 'mouse') return; ptr.x = e.clientX; ptr.y = e.clientY; };
    const leave = () => { ptr.x = ptr.y = -9999; };
    colors(); resize(); raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('themechange', colors);
    document.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); window.removeEventListener('themechange', colors); document.removeEventListener('pointerleave', leave); };
  }, []);
  return <canvas className="ambient-particles" aria-hidden="true" />;
}

function useLightEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const sel = '.project-card,.strength-grid article,.principles-grid article,.cert-card,.resume-card,.contact-row,.timeline-item,.contact-aside,.engineering-note,.project-count,.stat,.j-card,.stack-card';
    const mag = '.button,.topbar-cta,.icon-btn,.menu-toggle,.copy-btn';
    const cur = { x: window.innerWidth / 2, y: window.innerHeight * .3 };
    const tgt = { ...cur };
    let raf = 0, tick = 0, evt = null, magEl = null, hasPtr = false, glowEl = null, img = null, c1 = null, c2 = null;
    const pick = (el, q) => (el && el.isConnected ? el : document.querySelector(q));
    const loop = () => {
      cur.x += (tgt.x - cur.x) * .12; cur.y += (tgt.y - cur.y) * .12;
      glowEl = pick(glowEl, '.cursor-glow');
      if (glowEl) glowEl.style.transform = `translate3d(${cur.x.toFixed(1)}px,${cur.y.toFixed(1)}px,0)`;
      const nx = (cur.x / window.innerWidth) * 2 - 1, ny = (cur.y / window.innerHeight) * 2 - 1;
      img = pick(img, '.hero-photo img'); c1 = pick(c1, '.chip-1'); c2 = pick(c2, '.chip-2');
      if (img) img.style.translate = `${(nx * -7).toFixed(2)}px ${(ny * -6).toFixed(2)}px`;
      if (c1) c1.style.transform = `translate(${(nx * 12).toFixed(2)}px,${(ny * 9).toFixed(2)}px)`;
      if (c2) c2.style.transform = `translate(${(nx * -10).toFixed(2)}px,${(ny * -8).toFixed(2)}px)`;
      raf = Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) > .5 ? requestAnimationFrame(loop) : 0;
    };
    const release = () => { if (magEl) { magEl.style.setProperty('--tx', '0'); magEl.style.setProperty('--ty', '0'); magEl = null; } };
    const process = () => {
      tick = 0;
      const e = evt;
      if (!e) return;
      if (!hasPtr) { hasPtr = true; root.classList.add('has-pointer'); }
      tgt.x = e.clientX; tgt.y = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
      const t = e.target;
      if (!t || !t.closest) return;
      const el = t.closest(sel);
      if (el) { const r = el.getBoundingClientRect(); el.style.setProperty('--x', e.clientX - r.left + 'px'); el.style.setProperty('--y', e.clientY - r.top + 'px'); }
      const m = t.closest(mag);
      if (m !== magEl) release();
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.setProperty('--tx', (((e.clientX - (r.left + r.width / 2)) / r.width) * 8).toFixed(2));
        m.style.setProperty('--ty', (((e.clientY - (r.top + r.height / 2)) / r.height) * 6).toFixed(2));
        magEl = m;
      }
    };
    const move = (e) => { if (e.pointerType && e.pointerType !== 'mouse') return; evt = e; if (!tick) tick = requestAnimationFrame(process); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', release);
    return () => {
      cancelAnimationFrame(raf); cancelAnimationFrame(tick);
      window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', release);
      if (img) img.style.translate = ''; if (c1) c1.style.transform = ''; if (c2) c2.style.transform = '';
    };
  }, []);
}

function useGlide(dep) {
  const ref = useRef(null);
  const [pill, setPill] = useState(null);
  useLayoutEffect(() => {
    const move = () => { const el = ref.current?.querySelector('.selected'); if (el) setPill({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }); };
    move();
    window.addEventListener('resize', move);
    document.fonts?.ready.then(move);
    return () => window.removeEventListener('resize', move);
  }, [dep]);
  return [ref, pill];
}
const glidePill = (pill) => pill && <span className="glide-pill" aria-hidden="true" style={{ transform: `translate(${pill.x}px,${pill.y}px)`, width: pill.w, height: pill.h }} />;

function CopyButton({ text, done, label }) {
  const [ok, setOk] = useState(false);
  useEffect(() => { if (!ok) return undefined; const t = setTimeout(() => setOk(false), 1800); return () => clearTimeout(t); }, [ok]);
  return <button type="button" className={`copy-btn ${ok ? 'ok' : ''}`} onClick={() => { copyText(text, done); setOk(true); }} aria-label={label}><Icon key={String(ok)} name={ok ? 'check' : 'copy'} size={15} /></button>;
}

function Ribbon({ items, className, reverse }) {
  return <div className={`ribbon ${className}`}><div className={`ribbon-track ${reverse ? 'reverse' : ''}`}>{[0, 1, 2, 3].map((k) => <React.Fragment key={k}>{items.map((t) => <React.Fragment key={t}><span>{t}</span><i className="fa-solid fa-diamond" /></React.Fragment>)}</React.Fragment>)}</div></div>;
}

function useSoftScroll(active) {
  useEffect(() => {
    const root = document.documentElement;
    const one = (q) => document.querySelector(q);
    const e = { blobs: [...document.querySelectorAll('.aurora i')], tracks: [...document.querySelectorAll('.ribbon-track')], copy: one('.hero-copy'), art: one('.hero-art'), intro: one('.page-intro>div:first-child'), bar: one('.progress'), fill: one('.progress-fill'), glow: one('.progress-glow'), ring: one('.to-top .ring') };
    const blobK = [.05, .09, .13, .07];
    let raf = 0, pRaf = 0, pCur = 0, pTgt = 0, pLast = 0, idle = 0, max = 0, vw = window.innerWidth, sc = false, busy = false;
    const measure = () => { max = Math.max(0, document.body.scrollHeight - window.innerHeight); vw = window.innerWidth; };
    const fade = (el, y, span, rate) => { if (el) { el.style.opacity = Math.max(0, Math.min(1, 1.2 - y / span)).toFixed(3); el.style.translate = `0 ${(y * rate).toFixed(1)}px`; } };
    const pLoop = (now) => {
      const dt = Math.min(64, now - pLast || 16); pLast = now;
      pCur += (pTgt - pCur) * (1 - Math.exp(-dt / 150));
      const done = Math.abs(pTgt - pCur) < .0005;
      if (done) pCur = pTgt;
      if (e.fill) e.fill.style.transform = `scaleX(${pCur.toFixed(4)})`;
      if (e.glow) e.glow.style.transform = `translateX(${(pCur * vw).toFixed(1)}px)`;
      if (e.bar) e.bar.style.opacity = Math.min(1, pCur * 40).toFixed(3);
      if (e.ring) e.ring.style.strokeDashoffset = (125.66 * (1 - pCur)).toFixed(2);
      pRaf = done ? 0 : requestAnimationFrame(pLoop);
    };
    const update = (quiet) => {
      raf = 0;
      const y = window.scrollY;
      fx.y = y;
      pTgt = max > 0 ? Math.min(1, y / max) : 0;
      e.blobs.forEach((bl, i) => { bl.style.translate = `0 ${(-y * blobK[i]).toFixed(1)}px`; });
      e.tracks.forEach((t) => { t.style.translate = `${(-y * .04).toFixed(1)}px 0`; });
      if (vw > 760) { fade(e.copy, y, 520, .1); fade(e.art, y, 640, .18); fade(e.intro, y, 520, .08); }
      const s = y > 480;
      if (s !== sc) { sc = s; root.classList.toggle('scrolled', s); }
      if (quiet !== true) {
        if (!busy) { busy = true; fx.scrolling = true; if (e.bar) e.bar.classList.add('scrolling'); }
        clearTimeout(idle);
        idle = setTimeout(() => { busy = false; fx.scrolling = false; if (e.bar) e.bar.classList.remove('scrolling'); }, 650);
      }
      if (!pRaf) { pLast = 0; pRaf = requestAnimationFrame(pLoop); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(() => { measure(); on(); });
    ro.observe(document.body);
    measure(); update(true);
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf); cancelAnimationFrame(pRaf); clearTimeout(idle); ro.disconnect(); fx.scrolling = false;
      window.removeEventListener('scroll', on); window.removeEventListener('resize', on);
      [...e.blobs, ...e.tracks, e.copy, e.art, e.intro].forEach((el) => { if (el) { el.style.translate = ''; el.style.opacity = ''; } });
    };
  }, [active]);
  useLayoutEffect(() => {
    const groups = [
      ['left', '.principles-section>div:first-child,.timeline-item,.quick-copy,.contact-layout>div:first-child'],
      ['right', '.principles-grid article,.resume-aside .resume-card,.contact-aside,.quick-form'],
      ['zoom', '.stat,.skills-band,.footer-top,.project-count'],
      ['pop', '.skill-cloud span'],
      ['fade', '.ribbons'],
      ['up', '.section-heading,.project-card,.strength-grid article,.cert-card,.j-card,.stack-card,.contact-row,.engineering-note,.resume-pdf,.section-link,.resume-card'],
    ];
    const seen = new Set();
    groups.forEach(([kind, q]) => document.querySelectorAll(q).forEach((el) => { if (seen.has(el)) return; seen.add(el); if (!el.dataset.rv) el.dataset.rv = kind; }));
    const els = [...seen].filter((el) => !el.classList.contains('in'));
    els.forEach((el) => el.classList.add('rv'));
    const io = new IntersectionObserver((entries) => {
      const hits = entries.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0);
      hits.sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top || x.boundingClientRect.left - y.boundingClientRect.left);
      hits.forEach((e, i) => {
        const el = e.target;
        el.style.transitionDelay = e.boundingClientRect.top < 0 ? '0ms' : Math.min(i, 8) * 90 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
        setTimeout(() => { el.style.transitionDelay = ''; }, 2000);
      });
    }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [active]);
}

function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const root = document.documentElement;
    let target = window.scrollY, current = window.scrollY, raf = 0, last = 0, max = 0;
    const measure = () => { max = Math.max(0, root.scrollHeight - window.innerHeight); };
    const tick = (now) => {
      const dt = Math.min(64, now - last || 16); last = now;
      current += (target - current) * (1 - Math.exp(-dt / 130));
      if (Math.abs(target - current) < .5) { current = target; raf = 0; } else raf = requestAnimationFrame(tick);
      window.scrollTo(0, current);
    };
    const onWheel = (e) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (root.style.overflow === 'hidden' || e.target.closest?.('.drawer,textarea,iframe,.image-viewer,select')) return;
      e.preventDefault();
      if (!raf) { target = window.scrollY; current = window.scrollY; measure(); }
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      target = Math.min(max, Math.max(0, target + dy));
      if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; target = current = window.scrollY; };
    const onScroll = () => { if (!raf && Math.abs(window.scrollY - current) > 2) target = current = window.scrollY; };
    root.classList.add('smooth');
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', stop);
    window.addEventListener('pointerdown', stop);
    window.addEventListener('hashchange', stop);
    window.addEventListener('popstate', stop);
    return () => {
      cancelAnimationFrame(raf); root.classList.remove('smooth');
      window.removeEventListener('wheel', onWheel); window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', stop);
      window.removeEventListener('pointerdown', stop); window.removeEventListener('hashchange', stop); window.removeEventListener('popstate', stop);
    };
  }, []);
}

let glideRaf = 0;
function glideTo(y, done) {
  cancelAnimationFrame(glideRaf);
  const start = window.scrollY, dist = y - start;
  if (Math.abs(dist) < 2) { if (done) done(); return; }
  const dur = Math.min(2500, 850 + Math.abs(dist) * .34);
  const t0 = performance.now();
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  const stop = () => { cancelAnimationFrame(glideRaf); events.forEach((n) => window.removeEventListener(n, stop)); if (done) done(); };
  events.forEach((n) => window.addEventListener(n, stop, { passive: true }));
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    window.scrollTo(0, start + dist * ease(k));
    if (k < 1) glideRaf = requestAnimationFrame(step); else stop();
  };
  glideRaf = requestAnimationFrame(step);
}

function ToTop() {
  const [going, setGoing] = useState(false);
  return <button className={`to-top ${going ? 'going' : ''}`} type="button" aria-label="Volver arriba" onClick={() => { setGoing(true); glideTo(0, () => setGoing(false)); }}><svg viewBox="0 0 48 48" aria-hidden="true"><circle className="ring-bg" cx="24" cy="24" r="20" /><circle className="ring" cx="24" cy="24" r="20" /></svg><span className="tt-arrows" aria-hidden="true"><i className="fa-solid fa-arrow-up" /><i className="fa-solid fa-arrow-up" /></span></button>;
}

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  const toggle = (e) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (err) { /* storage no disponible */ }
      const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', next === 'dark' ? '#070a14' : '#f1f4fa');
      window.dispatchEvent(new Event('themechange'));
    };
    setTheme(next);
    if (document.startViewTransition) {
      const r = e?.currentTarget?.getBoundingClientRect?.();
      document.documentElement.style.setProperty('--vx', (r ? r.left + r.width / 2 : window.innerWidth / 2) + 'px');
      document.documentElement.style.setProperty('--vy', (r ? r.top + r.height / 2 : 0) + 'px');
      document.startViewTransition(apply);
    } else apply();
  };
  return [theme, toggle];
}

function toast(message) { window.dispatchEvent(new CustomEvent('toast', { detail: message })); }
async function copyText(text, label = 'Copiado') {
  try { await navigator.clipboard.writeText(text); toast(label); return; } catch (e) { /* intenta el método alterno */ }
  try {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); toast(ok ? label : 'No se pudo copiar');
  } catch (e) { toast('No se pudo copiar'); }
}

function Toast() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    let timer = 0;
    const on = (e) => { setMessage(e.detail); clearTimeout(timer); timer = setTimeout(() => setMessage(''), 2200); };
    window.addEventListener('toast', on);
    return () => { window.removeEventListener('toast', on); clearTimeout(timer); };
  }, []);
  return <div className={`toast ${message ? 'show' : ''}`} role="status" aria-live="polite"><Icon name="check" size={14} /> {message}</div>;
}

const limaTime = () => new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Lima' }).format(new Date());
function LimaClock() {
  const [time, setTime] = useState(limaTime);
  useEffect(() => { const id = setInterval(() => setTime(limaTime()), 20000); return () => clearInterval(id); }, []);
  return <span className="clock"><Icon name="clock" size={14} /> {time} en Lima</span>;
}

function CountUp({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => { const k = Math.min(1, (t - t0) / 1400); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }, { threshold: .5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

const navIcons = { inicio: 'house', 'sobre-mi': 'user', proyectos: 'folder', trayectoria: 'route', contacto: 'mail' };

function Drawer({ open, onClose, active, theme, onTheme }) {
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const timer = setTimeout(() => panel.current?.querySelector('button')?.focus(), 120);
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      const f = [...panel.current.querySelectorAll('a[href],button')];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    const onResize = () => { if (window.innerWidth > 1060) onClose(); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { clearTimeout(timer); root.style.overflow = ''; document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [open, onClose]);
  return createPortal(<div className={`drawer-wrap ${open ? 'open' : ''}`} aria-hidden={!open}>
    <div className="drawer-overlay" onClick={onClose} />
    <aside className="drawer" ref={panel} role="dialog" aria-modal="true" aria-label="Menú de navegación">
      <div className="drawer-head"><span className="brand-mark">RC<span>.</span></span><button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar menú"><Icon name="close" size={20} /></button></div>
      <nav className="drawer-nav" aria-label="Navegación móvil">{routes.map((r, i) => <a key={r.id} href={r.href} style={{ '--i': i }} className={active === r.id ? 'active' : ''} aria-current={active === r.id ? 'page' : undefined} onClick={onClose}><span className="di"><Icon name={navIcons[r.id]} size={16} /></span>{r.label}<Icon name="arrow" size={15} /></a>)}</nav>
      <div className="drawer-foot">
        <button type="button" className="drawer-theme" onClick={onTheme}><span><Icon name={theme === 'dark' ? 'moon' : 'sun'} size={16} /> {theme === 'dark' ? 'Modo oscuro' : 'Modo claro'}</span><span className={`switch ${theme === 'light' ? 'on' : ''}`} aria-hidden="true" /></button>
        <a className="button button-primary" href="/contacto" onClick={onClose}>Hablemos <Icon name="arrow" size={16} /></a>
        <div className="drawer-meta"><span className="availability"><i />Abierto a oportunidades</span><LimaClock /></div>
      </div>
    </aside>
  </div>, document.body);
}

function Header({ active, theme, onTheme }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const navRef = useRef(null);
  const [np, setNp] = useState(null);
  const place = useCallback((el) => { if (el) setNp({ x: el.offsetLeft, w: el.offsetWidth }); }, []);
  useLayoutEffect(() => {
    const rest = () => place(navRef.current?.querySelector('a.active'));
    rest();
    window.addEventListener('resize', rest);
    document.fonts?.ready.then(rest);
    return () => window.removeEventListener('resize', rest);
  }, [active, place]);
  return <><header className="topbar"><div className="topbar-inner">
    <a className="brand" href="/" aria-label="Renzo Crisanto, inicio"><span className="brand-mark">RC<span>.</span></span><span className="brand-label">Renzo Crisanto<small>Software Engineering</small></span></a>
    <nav className="nav-desktop" ref={navRef} aria-label="Navegación principal" onMouseOver={(e) => place(e.target.closest('a'))} onFocus={(e) => place(e.target.closest('a'))} onMouseLeave={() => place(navRef.current?.querySelector('a.active'))}>{np && <span className="nav-pill" aria-hidden="true" style={{ transform: `translateX(${np.x}px)`, width: np.w }} />}{routes.map((r) => <a key={r.id} href={r.href} className={active === r.id ? 'active' : ''} aria-current={active === r.id ? 'page' : undefined}>{r.label}</a>)}</nav>
    <button className="icon-btn" type="button" onClick={onTheme} aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}><Icon key={theme} name={theme === 'dark' ? 'sun' : 'moon'} size={19} /></button>
    <a href="/contacto" className="topbar-cta">Hablemos <Icon name="arrow" size={16} /></a>
    <button className="menu-toggle" type="button" onClick={() => setOpen(true)} aria-label="Abrir menú" aria-expanded={open}><Icon name="menu" size={22} /></button>
  </div></header><Drawer open={open} onClose={close} active={active} theme={theme} onTheme={onTheme} /></>;
}

function Stats() {
  return <section className="stats" aria-label="Resumen en cifras">{stats.map((x) => <div className="stat" key={x.label}><span className="stat-icon"><Icon name={x.icon} size={18} /></span><strong><CountUp to={x.value} /></strong><span className="stat-label">{x.label}</span></div>)}</section>;
}

function Journey() {
  return <section className="content-section"><SectionHeading eyebrow="" title="Mi recorrido" copy="De la universidad a la práctica, un paso a la vez." /><ol className="journey">{journey.map((j) => <li className="j-card" key={j.year}><span className="j-year">{j.year}</span><span className="j-icon"><Icon name={j.icon} size={18} /></span><h3>{j.title}</h3><p>{j.text}</p></li>)}</ol></section>;
}

function QuickMessage() {
  const topics = ['Oportunidad laboral', 'Proyecto o colaboración', 'Solo saludar'];
  const [f, setF] = useState({ name: '', topic: topics[0], msg: '' });
  const [tref, tp] = useGlide(f.topic);
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${f.topic}${f.name ? ' · ' + f.name : ''}`)}&body=${encodeURIComponent(`Hola Renzo,\n\n${f.msg}\n\n${f.name ? '— ' + f.name : ''}`)}`;
  return <section className="quick-section"><div className="quick-copy"><h2>Prefiero escribirte<br />ahora mismo.</h2><p>Completa los campos y se abrirá tu correo con el mensaje listo para enviar.</p></div>
    <div className="quick-form"><label className="field"><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder=" " autoComplete="name" /><span>Tu nombre</span></label>
      <div className={`topic-row glide ${tp ? 'ready' : ''}`} ref={tref} role="group" aria-label="Motivo del mensaje">{glidePill(tp)}{topics.map((t) => <button type="button" key={t} className={f.topic === t ? 'selected' : ''} onClick={() => setF({ ...f, topic: t })}>{t}</button>)}</div>
      <label className="field"><textarea rows="4" maxLength={600} value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} placeholder=" " /><span>Cuéntame qué tienes en mente</span><em className="count">{f.msg.length}/600</em></label>
      <a className="button button-primary" href={href}>Abrir en mi correo <Icon name="paper" size={17} /></a></div></section>;
}

function Words({ text, from = 0 }) {
  return text.split(' ').map((w, i) => <React.Fragment key={i}><span className="w"><span style={{ '--i': from + i }}>{w}</span></span>{' '}</React.Fragment>);
}

function Eyebrow() { return null; }
function SectionHeading({ eyebrow, title, copy }) { return <div className="section-heading"><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{copy && <p>{copy}</p>}</div>; }

function ProjectCard({ project, featured = false, showGallery = true }) {
  const [preview, setPreview] = useState(null);
  const [selectedScreen, setSelectedScreen] = useState(0);
  useEffect(() => {
    if (!preview) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') setPreview(null); };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [preview]);
  return <article className={`project-card tone-${project.color} ${featured ? 'project-featured' : ''} ${project.gallery ? 'gallery-project' : ''}`}>
    {showGallery && project.gallery && <div className="project-gallery"><button type="button" className="gallery-screen" onClick={() => setPreview(project.gallery[selectedScreen])} aria-label={`Ampliar captura: ${project.gallery[selectedScreen].label}`}><img src={project.gallery[selectedScreen].src} alt={`Captura del proyecto · ${project.gallery[selectedScreen].label}`} loading="lazy" decoding="async"/><span><Icon name="arrow" size={14}/></span></button><div className="gallery-tabs" role="tablist" aria-label="Capturas del proyecto">{project.gallery.map((image,index)=><button type="button" role="tab" aria-selected={selectedScreen===index} className={selectedScreen===index?'selected':''} key={image.src} onClick={()=>setSelectedScreen(index)}>{image.label}</button>)}</div></div>}
    <div className="project-details">
    <div className="project-top"><span className="project-symbol"><Icon name={project.icon} size={22}/></span><span className="project-type">{project.type}</span>{project.url ? <a className="project-open" href={project.url} target="_blank" rel="noreferrer" aria-label={`Abrir ${project.name}`}><Icon name="arrow" size={17}/></a> : <span className="project-open" title="Experiencia documentada"><Icon name="check" size={15}/></span>}</div>
    <h3>{project.name}</h3><p>{project.description}</p>
    <div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
    {project.details && <details className="project-details-list"><summary>Más información <Icon name="arrowRight" size={14}/></summary><ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></details>}
    {(project.url || project.repository || project.profile) && <div className="project-links">
      {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Abrir demo <Icon name="arrowRight" size={16}/></a>}
      {project.repository && <a className="project-link" href={project.repository} target="_blank" rel="noreferrer"><Icon name="github" size={16}/> Código fuente</a>}
      {project.profile && <a className="project-link" href={project.profile} target="_blank" rel="noreferrer"><Icon name="github" size={16}/> Mi GitHub</a>}
    </div>}
    </div>
    {preview && createPortal(<div className="image-viewer" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setPreview(null); }}><div className="image-viewer-panel" role="dialog" aria-modal="true" aria-label={`Captura: ${preview.label}`}><button type="button" className="image-viewer-close" onClick={() => setPreview(null)} aria-label="Cerrar imagen"><Icon name="close" size={20}/></button><img src={preview.src} alt={`Captura del proyecto: ${preview.label}`}/><span>{preview.label} · Proyecto</span></div></div>, document.body)}
  </article>;
}

function Home() {
  return <main className="page-shell home-page">
    <section className="hero">
      <div className="hero-copy"><Eyebrow>PORTAFOLIO · LA MOLINA, LIMA</Eyebrow><h1><Words text="Aprendo tecnología"/><br/><span className="sub"><Words text="con propósito." from={2}/></span></h1><p className="hero-lead">Soy Renzo Crisanto, estudiante de Ingeniería de Software. Me apasionan la innovación tecnológica y el impacto social, con atención al rendimiento, la escalabilidad y la legibilidad.</p>
        <div className="hero-actions"><a className="button button-primary" href="/proyectos">Explorar proyectos <Icon name="arrowRight"/></a><a className="button button-quiet" href="/contacto">Conversemos <Icon name="arrow" size={17}/></a></div>
        <div className="hero-meta"><span className="availability"><i/>Abierto a oportunidades</span><span>USIL · 2022 - actualidad</span><LimaClock/></div>
      </div>
      <div className="hero-art"><figure className="hero-photo"><img src="/images/renzo-crisanto.png" alt="Retrato de Renzo Crisanto"/><span className="float-chip chip-1"><Icon name="code" size={14}/> React · Java</span><span className="float-chip chip-2"><Icon name="layers" size={14}/> Ingeniería de Software</span><figcaption>Renzo Crisanto, La Molina, Lima</figcaption></figure></div>
    </section>
    <Stats/>
    <div className="ribbons" aria-hidden="true"><Ribbon className="ribbon-a" items={['Desarrollo web','Bases de datos','Diseño de sistemas','Aprendizaje continuo']}/><Ribbon className="ribbon-b" reverse items={skills.map((x) => x.name)}/></div>
    <section className="content-section"><SectionHeading eyebrow="EXPERIENCIA DESTACADA" title="Tecnología al servicio del trabajo" copy="Una mirada a mi experiencia en soporte de TI y gestión técnica."/><div className="project-grid featured-grid">{projects.map((p) => <ProjectCard key={p.name} project={p} featured={false} showGallery={false}/>)}</div><a className="section-link" href="/trayectoria">Ver mi trayectoria <Icon name="arrowRight"/></a></section>
    <Journey/>
    <section className="principles-section"><div><Eyebrow>MI FORMA DE TRABAJAR</Eyebrow><h2>Buen software empieza<br/>con buenas preguntas.</h2></div><div className="principles-grid"><article><span>01</span><h3>Entender el problema</h3><p>Antes de elegir herramientas, aclaro quién lo necesita y qué debe mejorar.</p></article><article><span>02</span><h3>Diseñar el sistema</h3><p>Modelo datos, flujos y componentes para que cada pieza tenga un propósito.</p></article><article><span>03</span><h3>Iterar con criterio</h3><p>Construyo, valido y refino con atención a la claridad, el rendimiento y el detalle.</p></article></div></section>
    <section className="skills-band"><div><Eyebrow>CAJA DE HERRAMIENTAS</Eyebrow><h2>Innovación con propósito.</h2></div><div className="skill-cloud">{skills.slice(0,8).map(s=><span key={s.name}>{s.name}</span>)}</div><a className="text-link" href="/sobre-mi">Conoce mi perfil <Icon name="arrowRight"/></a></section>
  </main>;
}

function About() {
  return <main className="page-shell">
    <section className="page-intro about-intro"><div><Eyebrow>PERFIL PROFESIONAL</Eyebrow><h1><Words text="Innovación técnica."/><br/><span className="sub"><Words text="Impacto social." from={2}/></span></h1><p>Soy estudiante de Ingeniería de Software en la Universidad San Ignacio del Loyola. Me motiva la innovación tecnológica y la creación de soluciones legibles, escalables y útiles para las personas.</p><div className="intro-tags"><span><Icon name="pin" size={15}/> La Molina, Lima</span><span><Icon name="globe" size={15}/> Castellano · Inglés intermedio</span></div></div><div className="portrait-wrap"><div className="portrait-frame"><img src="/images/renzo-crisanto.png" alt="Retrato de Renzo Crisanto"/></div><div className="portrait-note"><span>Enfoque actual</span><strong>Tecnología &amp; aprendizaje</strong></div></div></section>
    <section className="content-section"><SectionHeading eyebrow="FORTALEZAS" title="Un perfil que conecta disciplinas"/><div className="strength-grid"><article><Icon name="layers"/><h3>Desarrollo full stack</h3><p>Me gusta recorrer el producto completo: interfaz, lógica de negocio y persistencia.</p></article><article><Icon name="workflow"/><h3>Pensamiento sistémico</h3><p>Organizo problemas en flujos, responsabilidades y datos que se puedan mantener.</p></article><article><Icon name="activity"/><h3>Orientación a las personas</h3><p>La solución importa cuando es clara y mejora de verdad el trabajo de alguien.</p></article></div></section>
    <section className="content-section"><SectionHeading eyebrow="STACK" title="Herramientas con las que construyo" copy="Tecnologías que uso en mis proyectos y prácticas."/><div className="stack-grid">{stackGroups.map((g) => <article className="stack-card" key={g.name}><div className="stack-head"><span className="stat-icon"><Icon name={g.icon} size={18}/></span><h3>{g.name}</h3></div><div className="chips">{g.items.map((x) => <span key={x.name}>{x.name}</span>)}</div><div className="level"><span className="meter" role="img" aria-label="Nivel intermedio"><i className="on"/><i className="on"/><i/></span>{g.items[0].level}</div></article>)}</div></section>
    <section className="content-section cert-section"><SectionHeading eyebrow="FORMACIÓN Y LOGROS" title="Certificados y reconocimientos" copy="Cursos, experiencia profesional, redes y hackatones que respaldan mi formación."/><div className="cert-grid">{certificates.map((cert) => <a className="cert-card cert-card-link" href={cert.url} target="_blank" rel="noreferrer" key={cert.name} aria-label={`Ver certificado: ${cert.name}`}><span className="cert-copy"><span className="cert-category">{cert.category}</span><strong>{cert.name}</strong><small>{cert.detail}</small></span><span className="cert-open"><Icon name="arrowRight" size={15}/></span></a>)}</div></section>
  </main>;
}

function Projects() {
  const [filter, setFilter] = useState('Todos');
  const [gref, gp] = useGlide(filter);
  const filters = ['Todos','Full stack','Frontend','Producto'];
  const shown = projects.filter((p) => filter==='Todos' || (filter==='Full stack' ? p.stack.some(s=>['JavaScript','React','MySQL','SQL Server'].includes(s)) : filter==='Frontend' ? p.stack.some(s=>['HTML','HTML5','CSS','React','Bootstrap','Tailwind CSS'].includes(s)) : p.type.toLowerCase().includes('negocio') || p.type.toLowerCase().includes('productividad')));
  return <main className="page-shell projects-page"><section className="page-intro projects-intro"><div><Eyebrow>PORTAFOLIO DE INGENIERÍA</Eyebrow><h1><Words text="Proyectos con"/><br/><span className="sub"><Words text="problemas reales." from={2}/></span></h1><p>Una selección de aplicaciones, sistemas de gestión y experiencias web. Cada proyecto es una oportunidad para pensar el flujo completo, desde la necesidad hasta la implementación.</p></div><div className="project-count"><strong>{String(projects.length).padStart(2,'0')}</strong><span>proyectos<br/>seleccionados</span><Icon name="terminal" size={28}/></div></section>
    <div className={`filter-row glide ${gp ? 'ready' : ''}`} ref={gref} role="group" aria-label="Filtrar proyectos">{glidePill(gp)}{filters.map(f=>{const n=f==='Todos'?projects.length:projects.filter((p)=>f==='Full stack'?p.stack.some(s=>['JavaScript','React','MySQL','SQL Server'].includes(s)):f==='Frontend'?p.stack.some(s=>['HTML','HTML5','CSS','React','Bootstrap','Tailwind CSS'].includes(s)):p.type.toLowerCase().includes('negocio')||p.type.toLowerCase().includes('productividad')).length;return <button className={filter===f?'selected':''} onClick={()=>setFilter(f)} key={f} disabled={n===0} aria-pressed={filter===f}>{f}<span>{String(n).padStart(2,'0')}</span></button>;})}</div>
    <div className="project-grid all-projects">{shown.map((project)=> <ProjectCard key={project.name} project={project} featured={project.featured}/>)}</div>
    <section className="engineering-note"><Icon name="code" size={23}/><div><strong>Ingeniería detrás de la interfaz</strong><p>Mis proyectos combinan modelado de datos, flujos de usuario y decisiones de implementación. Explora las demos para ver cada solución en acción.</p></div></section>
  </main>;
}

function Resume() {
  return <main className="page-shell resume-page"><section className="page-intro resume-intro"><div><Eyebrow>TRAYECTORIA</Eyebrow><h1><Words text="Aprender. Contribuir."/><br/><span className="sub"><Words text="Seguir creciendo." from={2}/></span></h1><p>Formación en Ingeniería de Software y experiencia en soporte de TI y gestión técnica.</p><a className="button button-primary" href={pdf} download="CV_Renzo_Crisanto_Profesional.pdf"><Icon name="download"/> Descargar currículum</a></div><div className="resume-stamp"><Icon name="file" size={30}/><span>Currículum<br/><strong>Perfil técnico</strong></span></div></section>
    <div className="resume-columns"><div><SectionHeading eyebrow="EXPERIENCIA" title="Trabajo y práctica"/><article className="timeline-item"><span className="timeline-dot"/><small>Zwei Hunde Ingenieros SAC (ZHI)</small><h3>Practicante de Oficina Técnica - OTC</h3><p>Agosto 2025 - diciembre 2025. Brindé soporte de TI y participé en la gestión técnica, contribuyendo a las actividades del área.</p><div className="timeline-tags"><span>Soporte de TI</span><span>Gestión técnica</span><span>Trabajo en equipo</span></div></article><SectionHeading eyebrow="FORMACIÓN" title="Base académica"/><article className="timeline-item"><span className="timeline-dot"/><small>Universidad San Ignacio del Loyola</small><h3>Ingeniería de Software</h3><p>Estudiante desde 2022, con formación en programación, desarrollo web y bases de datos.</p><div className="timeline-tags"><span>En curso</span><span>La Molina, Lima</span></div></article></div><aside className="resume-aside"><div className="resume-card"><Eyebrow>COMPETENCIAS</Eyebrow><h3>Stack técnico</h3>{[
      ['Lenguajes', 'JavaScript · Java · C++'],
      ['Frontend', 'HTML · CSS · React · Bootstrap · Tailwind'],
      ['Bases de datos', 'MySQL · SQL Server'],
      ['Herramientas', 'Microsoft Word · Excel · PowerPoint'],
      ['Fortalezas', 'Trabajo en equipo · Resolución de problemas · Comunicación efectiva'],
      ['Adaptabilidad', 'Programación versátil y aprendizaje continuo'],
    ].map(([title, detail]) => <div className="resume-skill" key={title}><strong>{title}</strong><span>{detail}</span></div>)}</div><div className="resume-card resume-language"><Eyebrow>IDIOMAS</Eyebrow><h3>Comunicación</h3><div><span>Español</span><strong>Nativo</strong></div><div><span>Inglés</span><strong>Intermedio</strong></div></div></aside></div>
    <details className="resume-pdf"><summary><span><Icon name="file"/> Ver currículum PDF</span><Icon name="arrow"/></summary><iframe title="Vista previa del currículum de Renzo Crisanto" src={pdf} loading="lazy"/></details>
  </main>;
}

function Contact() {
  const channels = [
    { label: 'Correo electrónico', value: EMAIL, href: `mailto:${EMAIL}`, icon: 'mail', copy: EMAIL, done: 'Correo copiado' },
    { label: 'Teléfono · WhatsApp', value: PHONE, href: WHATSAPP, icon: 'whatsapp', copy: PHONE, done: 'Teléfono copiado' },
    { label: 'GitHub', value: 'xXRenzoElProXx', href: 'https://github.com/xXRenzoElProXx', icon: 'github', copy: 'https://github.com/xXRenzoElProXx', done: 'Perfil copiado' },
  ];
  return <main className="page-shell contact-page"><section className="page-intro contact-intro"><div><Eyebrow>CONTACTO</Eyebrow><h1><Words text="Hagamos algo"/><br/><span className="sub"><Words text="que valga la pena." from={2}/></span></h1><p>¿Tienes una oportunidad, una idea o un reto interesante? Estoy abierto a conversar y explorar cómo puedo aportar.</p><div className="availability large"><i/>Disponible para oportunidades</div></div></section>
    <section className="contact-layout"><div><h2>El mejor comienzo<br/>es una conversación.</h2><div className="contact-list">{channels.map((c) => <div className="contact-row" key={c.label}><a className="contact-main" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noreferrer' : undefined}><span className="contact-icon"><Icon name={c.icon} size={20}/></span><span className="contact-text"><small>{c.label}</small><strong>{c.value}</strong></span><Icon name="arrow" size={18}/></a><CopyButton text={c.copy} done={c.done} label={`Copiar ${c.label}`}/></div>)}</div></div>
      <aside className="contact-aside"><Icon name="workflow" size={30}/><h3>Claro, directo<br/>y con propósito.</h3><p>Cuéntame brevemente qué tienes en mente. Responderé personalmente en cuanto pueda.</p><span className="contact-time"><Icon name="pin" size={15}/> La Molina, Lima · GMT−5</span><LimaClock/></aside></section>
    <QuickMessage/>
  </main>;
}

function routeFromPath(path) {
  const normalized = path.replace(/\/$/, '').toLowerCase();
  const aliases = {
    '': 'inicio', '/': 'inicio', '/index.html': 'inicio', '/index': 'inicio',
    '/sobre-mi': 'sobre-mi', '/sobremi': 'sobre-mi', '/sobremi.html': 'sobre-mi',
    '/proyectos': 'proyectos', '/proyectos.html': 'proyectos',
    '/trayectoria': 'trayectoria', '/cv': 'trayectoria', '/cv.html': 'trayectoria',
    '/contacto': 'contacto', '/contacto.html': 'contacto',
  };
  return aliases[normalized] || 'inicio';
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const active = routeFromPath(path);
  const [theme, toggleTheme] = useTheme();
  useLightEffects();
  useSoftScroll(active);
  useSmoothScroll();
  const content = active === 'sobre-mi' ? <About/> : active === 'proyectos' ? <Projects/> : active === 'trayectoria' ? <Resume/> : active === 'contacto' ? <Contact/> : <Home/>;
  useEffect(() => {
    const handleClick = (event) => {
      const link = event.target.closest('a[href]');
      if (!link || link.target || link.origin!==location.origin || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button!==0) return;
      const next = new URL(link.href);
      if (next.pathname.startsWith('/assets/') || next.pathname.startsWith('/images/')) return;
      event.preventDefault(); history.pushState({},'',next.pathname); setPath(next.pathname); window.scrollTo({top:0,behavior:'instant'});
    };
    const pop = () => setPath(location.pathname);
    document.addEventListener('click',handleClick); window.addEventListener('popstate',pop);
    return () => {document.removeEventListener('click',handleClick);window.removeEventListener('popstate',pop)};
  }, []);
  useEffect(()=>{document.title=`${routes.find(r=>r.id===active)?.label||'Inicio'} | Renzo Crisanto`},[active]);
  return <><button type="button" className="skip-link" onClick={() => { const m = document.querySelector('main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus(); } }}>Saltar al contenido</button><div className="progress" aria-hidden="true"><span className="progress-fill"/><span className="progress-glow"/></div><div className="aurora" aria-hidden="true"><i/><i/><i/><i/></div><div className="cursor-glow" aria-hidden="true"/><AmbientParticles/><Header active={active} theme={theme} onTheme={toggleTheme}/><div key={active} className="route">{content}</div><footer className="site-footer"><div className="footer-top"><p className="footer-cta">¿Construimos algo juntos?</p><a className="button button-primary" href="/contacto">Hablemos <Icon name="arrow" size={16}/></a></div><div className="footer-bottom"><span>© 2026 Renzo Crisanto</span><span>Construido con aprendizaje continuo.</span></div></footer><ToTop/><Toast/></>;
}

createRoot(document.getElementById('root')).render(<App/>);
