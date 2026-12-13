// Genera la web pública de Centro ProSalud.
//   node web-preview/generar.cjs <carpeta>   → vista previa: un solo HTML con las imágenes incluidas
//   node web-preview/generar.cjs --sitio     → sitio publicado: escribe site/index.html y copia las imágenes a site/img
// Las promociones se editan en la lista PROMOS (vacía = la sección no se muestra).
const fs = require('fs');
const IMG = __dirname + '/img/';
const SITIO = process.argv[2] === '--sitio';
// ── SEO: dirección pública de la web (cámbiela si el centro compra un dominio propio y vuelva a generar) ──
const URL_WEB = 'https://prosalud.mediconnectec.com/';
// Código de verificación de Google Search Console (método «Etiqueta HTML»: solo el valor de content="…"). Vacío = sin etiqueta.
const GOOGLE_VERIFY = 'ixm3UQ5SK7RWZcjZJlfdXXAfhPbV5Rn9ehB5k2jYGfU';
const DESC = 'Centro médico de especialidades en la Cdla. Las Orquídeas, Guayaquil. Medicina general, ecografía, pediatría, ginecología, odontología, podología y más. Agende su cita por WhatsApp las 24 horas.';
// Datos estructurados para Google (ficha de centro médico: dirección, horario, teléfono, especialidades)
const LD = {
  '@context': 'https://schema.org', '@type': 'MedicalClinic', name: 'Centro de Especialidades Médicas ProSalud', alternateName: 'ProSalud',
  url: URL_WEB, logo: URL_WEB + 'img/logo-icono.png', image: URL_WEB + 'img/fachada.jpg', description: DESC, telephone: '+593984166423',
  address: { '@type': 'PostalAddress', streetAddress: 'Cdla. Las Orquídeas, Mz. 1043, Solar 37 (frente a Taurus Gym)', addressLocality: 'Guayaquil', addressRegion: 'Guayas', addressCountry: 'EC' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '12:00' },
  ],
  medicalSpecialty: ['PrimaryCare', 'Pediatric', 'Gynecologic', 'Obstetric', 'Cardiovascular', 'Dermatology', 'Otolaryngologic', 'Psychiatric', 'Radiography', 'Dentistry'],
  availableService: ['Medicina General', 'Ecografía', 'Pediatría', 'Ginecología', 'Odontología', 'Cardiología', 'Dermatología', 'Traumatología', 'Otorrinolaringología', 'Psicología', 'Optometría', 'Podología', 'Rayos X', 'Laboratorio clínico', 'Electrocardiograma'].map((n) => ({ '@type': 'MedicalProcedure', name: n })),
  sameAs: ['https://www.instagram.com/prosaludcentro/', 'https://www.facebook.com/share/1FsDvS6d2Z/', 'https://www.tiktok.com/@centroprosalud'],
};
const SEO = `<link rel="canonical" href="${URL_WEB}">
<meta name="robots" content="index,follow">${GOOGLE_VERIFY ? `\n<meta name="google-site-verification" content="${GOOGLE_VERIFY}">` : ''}
<meta property="og:type" content="website"><meta property="og:locale" content="es_EC"><meta property="og:site_name" content="Centro ProSalud">
<meta property="og:title" content="Centro ProSalud — Centro médico de especialidades en Guayaquil"><meta property="og:description" content="${DESC}">
<meta property="og:url" content="${URL_WEB}"><meta property="og:image" content="${URL_WEB}img/fachada.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="img/logo-icono.png">
<script type="application/ld+json">${JSON.stringify(LD).replace(/</g, '\\u003c')}</script>`;
const usadas = new Set();
const img = (f) => SITIO ? (usadas.add(f), 'img/' + f) : 'data:image/' + (f.endsWith('.png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync(IMG + f).toString('base64');
const pic = (f, alt, cls = '') => `<img class="pic ${cls}" src="${img(f)}" alt="${alt}" loading="lazy">`;
// ── PROMOCIONES: edite esta lista cada mes (título, qué incluye, precio, precio anterior, imagen) ──
const PROMOS = [
  // Afiches de promociones: t = nombre (también va en el mensaje de WhatsApp), p = precio que se muestra, f = imagen en img/.
  // Para cambiarlos: ponga la imagen en web-preview/img, edite esta lista y vuelva a generar (node web-preview/generar.cjs --sitio).
  { t: 'Medicina General', p: '$31', f: 'afiche-medicina-general.jpg' },
  { t: 'Pediatría', p: '$39', f: 'afiche-pediatria.jpg' },
  { t: 'Ginecología', p: '$71', f: 'afiche-ginecologia.jpg' },
  { t: 'Ginecología Plus', p: '$40', f: 'afiche-ginecologia-plus.jpg' },
  { t: 'Cardiología', p: '$53', f: 'afiche-cardiologia.jpg' },
  { t: 'Traumatología + Rayos X', p: '$40', f: 'afiche-traumatologia.jpg' },
  { t: 'Psicología', p: 'desde $25', f: 'afiche-psicologia.jpg' },
  { t: 'Optometría · Valoración', p: 'Gratis', f: 'afiche-optometria.jpg' },
  { t: 'Podología · Valoración', p: 'Gratis', f: 'afiche-podologia.jpg' },
];
const VISOR = "document.addEventListener('click',function(e){var a=e.target.closest('.zoom'),lb=document.getElementById('lb');if(a){e.preventDefault();lb.querySelector('img').src=a.href;lb.querySelector('img').alt=a.getAttribute('aria-label');lb.classList.add('on');}else if(e.target.closest('.lb')&&!e.target.closest('.lb img')){lb.classList.remove('on');}});document.addEventListener('keydown',function(e){if(e.key==='Escape')document.getElementById('lb').classList.remove('on');});";
const waTo = (t) => 'https://wa.me/593984166423?text=' + encodeURIComponent('Hola Gia, quiero la promoción de: ' + t);
const WA = 'https://wa.me/593984166423?text=' + encodeURIComponent('Hola Gia, quiero agendar una cita');
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Clínica de especialidades PROSALUD, Cdla. Las Orquídeas, Guayaquil');
const especialidades = [
  ['Medicina General', 'Consulta, chequeos y control de enfermedades crónicas.', '$10'],
  ['Ecografía', 'Ecografías obstétricas, ginecológicas, abdominales y más.', 'desde $25'],
  ['Pediatría', 'Cuidado integral de bebés, niños y adolescentes.', '$20'],
  ['Ginecología', 'Salud de la mujer, control prenatal y planificación.', '$20'],
  ['Odontología', 'Limpieza, restauraciones y salud dental familiar.', '$10'],
  ['Cardiología', 'Evaluación del corazón y electrocardiograma.', '$25'],
  ['Dermatología', 'Cuidado de piel, cabello y uñas.', '$20'],
  ['Traumatología', 'Huesos, articulaciones, lesiones y dolor.', 'Consultar'],
  ['Otorrinolaringología', 'Oído, nariz y garganta.', '$20'],
  ['Psicología', 'Acompañamiento emocional para niños y adultos.', '$25'],
  ['Optometría', 'Examen visual y medida de la vista.', 'Consultar'],
  ['Podología', 'Uñas encarnadas, callos y cuidado de los pies.', 'Valoración gratis'],
  ['Rayos X', 'Radiografías con resultados ágiles.', 'desde $30'],
];
const otros = [
  ['Laboratorio clínico', 'Consultar'], ['Electrocardiograma (EKG)', '$20'], ['Revaloración (control)', '$10'],
  ['Aplicación de inyección', '$5'], ['Suero gástrico', '$35'], ['Infiltración', '$70'],
  ['Certificado médico', '$20'], ['Informe médico', '$25'], ['Cirugía menor', 'Consultar'],
];
const icons = {
  'Medicina General': '<path d="M6 3v6a6 6 0 0 0 12 0V3"/><path d="M12 15v2a4 4 0 0 0 8 0v-3"/><circle cx="20" cy="12" r="2"/>',
  'Ecografía': '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M7 12c1.5-4 3.5-4 5 0s3.5 4 5 0"/>',
  'Pediatría': '<circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/><path d="M10 7h.01M14 7h.01"/>',
  'Ginecología': '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>',
  'Odontología': '<path d="M7 3c-2 0-3.5 2-3 5 .4 2.5 1.5 4 2 7 .4 2.5 1 6 2.5 6s1.5-4 3.5-4 2 4 3.5 4 2.1-3.5 2.5-6c.5-3 1.6-4.5 2-7 .5-3-1-5-3-5-2.5 0-3 1.5-5 1.5S9.5 3 7 3z"/>',
  'Cardiología': '<path d="M20.8 5.6a5 5 0 0 0-8.8-1 5 5 0 0 0-8.8 1C1.6 9.3 5 13 12 20c7-7 10.4-10.7 8.8-14.4z"/><path d="M3 12h4l2-3 3 6 2-3h7"/>',
  'Dermatología': '<path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12z"/>',
  'Traumatología': '<path d="M5 19l14-14"/><circle cx="5" cy="17" r="2"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="5" r="2"/><circle cx="19" cy="7" r="2"/>',
  'Otorrinolaringología': '<path d="M6 9a6 6 0 0 1 12 0c0 4-4 5-4 9a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
  'Psicología': '<path d="M9 21v-3a7 7 0 1 1 8-6l2 4h-2v3a2 2 0 0 1-2 2h-1"/>',
  'Optometría': '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  'Podología': '<path d="M8 21c-2.5 0-4-2-4-5 0-4 2-7 2-11a3 3 0 0 1 6 0c0 3-1 5-1 8 0 2 1 3 1 5s-1.5 3-4 3z"/><circle cx="15" cy="4" r="1.3"/><circle cx="18" cy="6" r="1.2"/><circle cx="19.5" cy="9.3" r="1.1"/><circle cx="20" cy="12.6" r="1"/>',
  'Rayos X': '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 6v12M9 9h6M9 12h6M9 15h6"/>',
};
const ic = (n, s = 26) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;
const waIcon = (s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>`;
const logo = (c1, c2, c3) => `<svg viewBox="0 0 64 56" width="44" height="38" aria-hidden="true"><path d="M32 54C10 37 2 28 4 16 6 6 18 1 27 7c2 1.5 3.7 3.4 5 5.5 1.3-2.1 3-4 5-5.5 9-6 21-1 23 9 2 12-6 21-28 38z" fill="none" stroke="${c1}" stroke-width="4"/><circle cx="24" cy="22" r="4" fill="${c2}"/><circle cx="40" cy="22" r="4" fill="${c3}"/><circle cx="32" cy="30" r="3" fill="#3BAA4A"/><path d="M18 40c3-7 8-10 14-10s11 3 14 10" fill="none" stroke="#3BAA4A" stroke-width="3" stroke-linecap="round"/></svg>`;
const horas = [['Lunes a viernes', '08:00 – 18:00'], ['Sábados', '08:00 – 12:00'], ['Domingos', 'Cerrado']];
const faq = [
  ['¿Cómo agendo una cita?', 'Escríbanos por WhatsApp al 098 416 6423. Gia, nuestra asistente virtual, le muestra los horarios disponibles y confirma su cita en minutos, las 24 horas.'],
  ['¿Necesito cita para todas las especialidades?', 'La mayoría se atiende con cita para que no tenga que esperar. Laboratorio y algunos procedimientos se coordinan directamente con recepción.'],
  ['¿Puedo agendar para un familiar?', 'Sí. Desde el mismo WhatsApp puede agendar para sus hijos, padres u otros familiares.'],
  ['¿Cómo recibo mis resultados?', 'Por su privacidad, los resultados se entregan presentando su cédula o al correo registrado. No los enviamos por WhatsApp sin validar su identidad.'],
  ['¿Qué hago en una emergencia?', 'Llame de inmediato al 911 (ECU 911). Nuestro centro atiende consultas programadas y no es una sala de emergencias.'],
];
const photo = (label, cls = '') => `<div class="ph ${cls}" role="img" aria-label="${label}"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-8 7"/></svg><span>${label}</span></div>`;

function page(v) {
  const A = v === 'A';
  const css = A ? `
  :root{--bg:#fff;--soft:#FFF5F6;--soft2:#F2F8FF;--ink:#1D2433;--muted:#5B6475;--line:#ECEEF3;--red:#D7263D;--blue:#1F6FB2;--pink:#E0457B;--green:#2E9E48;--cta:#D7263D;--cta-ink:#fff;--radius:22px;--hfont:'Poppins',system-ui,sans-serif;--bfont:'Nunito',system-ui,sans-serif}
  .hero{background:radial-gradient(1200px 500px at 85% -10%,#FFE3E8 0,transparent 60%),radial-gradient(900px 500px at -10% 110%,#E3F0FF 0,transparent 60%),#fff}
  .hero h1 span{background:linear-gradient(90deg,var(--red),var(--pink));-webkit-background-clip:text;background-clip:text;color:transparent}
  .eyebrow{color:var(--red);background:#FFE8EC}
  .card .icon{background:linear-gradient(135deg,#FFE8EC,#E8F1FF);color:var(--red)}
  .card:nth-child(3n+2) .icon{color:var(--blue)} .card:nth-child(3n) .icon{color:var(--green)}
  .price{color:var(--blue)}
  .feature{background:linear-gradient(135deg,var(--blue),#164E86);color:#fff}
  .steps .n{background:var(--red);color:#fff}
  .band{background:var(--soft2)}
  footer{background:#1D2433;color:#C9CFDB}
  .ph{background:linear-gradient(135deg,#FDE7EC,#E5F0FC);color:#9AA6BA}
  ` : `
  :root{--bg:#FFFFFF;--soft:#F3F5F8;--soft2:#EAF8F2;--ink:#14243B;--muted:#5E6B7D;--line:#E3E8EF;--red:#1B4F8C;--blue:#1B4F8C;--pink:#F0896A;--green:#3DBE9A;--cta:#F0896A;--cta-ink:#fff;--gold:#3DBE9A;--coral:#F0896A;--mint:#BFEBDD;--navy:#163E70;--radius:10px;--hfont:'Montserrat',system-ui,sans-serif;--bfont:'Inter',system-ui,sans-serif}
  body{font-size:17px}
  body{background:var(--bg)}
  .hero{background:linear-gradient(90deg,rgba(18,46,86,.96) 0,rgba(22,62,112,.88) 42%,rgba(27,79,140,.45) 75%,rgba(27,79,140,.15) 100%),var(--bgimg) 60% center/cover no-repeat,#163E70;color:#fff;min-height:min(88vh,760px);display:flex;align-items:center;padding:96px 0}
  .hero > .wrap{width:100%}
  .hero .grid{grid-template-columns:minmax(0,720px)}
  .hero h1{font-size:clamp(2.6rem,5.6vw,4.6rem)}
  .hero .lead{font-size:clamp(1.12rem,1.6vw,1.32rem);max-width:600px}
  .hero .facts b{font-size:2rem;font-weight:800}
  .hero .btn{font-size:1.05rem;padding:1rem 1.6rem}
  @media (max-width:960px){.hero{background:linear-gradient(180deg,rgba(18,46,86,.9) 0,rgba(22,62,112,.82) 60%,rgba(22,62,112,.95) 100%),var(--bgimg) 70% center/cover no-repeat,#163E70;min-height:auto;padding:72px 0}}
  .hero p.lead,.hero .facts span{color:#D3E0F0}
  .hero h1{font-weight:800;letter-spacing:-.02em;line-height:1.08}
  .hero h1 span{color:var(--mint)}
  .hero .btn.ghost{color:#fff;border-color:rgba(255,255,255,.45)}
  .hero .facts{border-top:1px solid rgba(255,255,255,.2)}
  .hero .facts b{color:#fff}
  .eyebrow{color:#2A9E7E;background:transparent;padding:0;letter-spacing:.18em;text-transform:uppercase;font-size:.72rem}
  .hero .eyebrow{color:var(--mint)}
  h2{font-weight:800;letter-spacing:-.015em}
  h3{font-weight:700}
  .brand b{font-weight:800;font-size:1.55rem;letter-spacing:.01em;text-transform:none;line-height:1;background:linear-gradient(90deg,#163E70,#1B4F8C 55%,#2A9E7E);-webkit-background-clip:text;background-clip:text;color:transparent}
  footer .brand b{background:none;color:#fff}
  .brand small{font-size:.66rem;font-weight:600;letter-spacing:.16em;color:#2A9E7E;margin-top:5px;white-space:nowrap}
  footer .brand small{color:#9BD9C6 !important}
  .brand img{width:50px;height:auto}
  @media (max-width:420px){.brand b{font-size:1.3rem}.brand small{font-size:.56rem;letter-spacing:.1em}.brand img{width:42px}}
  .card{background:#fff;border-color:var(--line)}
  .card .icon{background:var(--soft2);border:1px solid var(--mint);color:var(--blue);border-radius:50%}
  .price{color:var(--blue);font-family:var(--hfont);font-size:1.3rem;font-weight:800}
  .feature{background:linear-gradient(135deg,#163E70,#1B4F8C);color:#fff}
  .feature .eyebrow{color:var(--mint)}
  .steps .n{background:var(--soft2);border:1px solid var(--mint);color:#2A9E7E;font-family:var(--hfont)}
  .band{background:var(--soft)}
  footer{background:#14243B;color:#B9C5D6}
  .btn.primary{letter-spacing:.04em}
  .ph{background:linear-gradient(135deg,#EAF8F2,#E8EEF7);color:#8A9AB0}
  .hero .ph{background:linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.05));color:#C9D8EC}
  .hero .ph{border:1px solid rgba(191,235,221,.5)}
  .top{background:rgba(255,255,255,.94)}
  .hero-wrap .top{background:transparent}
  `;
  const fonts = A ? 'family=Nunito:wght@400;600;700&family=Poppins:wght@500;600;700' : 'family=Montserrat:ital,wght@0,600;0,700;0,800;1,700&family=Inter:wght@400;500;600;700';
  const c = A ? ['#D7263D', '#1F6FB2', '#E0457B'] : ['#F0896A', '#1B4F8C', '#3DBE9A'];
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Centro ProSalud — Centro médico de especialidades en Guayaquil</title>
<meta name="description" content="Centro médico de especialidades en la Cdla. Las Orquídeas, Guayaquil. Medicina general, ecografía, pediatría, ginecología, odontología y más. Agende su cita por WhatsApp las 24 horas.">
${SITIO ? SEO : ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${fonts}&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:var(--bfont);color:var(--ink);background:var(--bg);line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit}img{max-width:100%}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px}
h1,h2,h3{font-family:var(--hfont);line-height:1.15;margin:0}
h2{font-size:clamp(1.8rem,3.4vw,2.6rem);margin:.4rem 0 .8rem}
.eyebrow{display:inline-block;font-weight:700;font-size:.8rem;padding:.35rem .8rem;border-radius:99px}
.sub{color:var(--muted);max-width:620px;margin:0 0 2.2rem}
section{padding:88px 0}
.btn{white-space:nowrap;display:inline-flex;align-items:center;gap:.55rem;padding:.9rem 1.4rem;border-radius:${A ? '99px' : '4px'};font-weight:700;text-decoration:none;border:1px solid transparent;transition:transform .15s,box-shadow .15s}
.btn:hover{transform:translateY(-1px)}
.btn.primary{background:var(--cta);color:var(--cta-ink);box-shadow:0 10px 24px -10px ${A ? 'rgba(215,38,61,.6)' : 'rgba(240,137,106,.7)'}}
.hero .btn.primary{${A ? '' : 'background:var(--coral);color:#fff'}}
.btn.ghost{border-color:var(--line);color:var(--ink);background:transparent}
.top{position:sticky;top:0;z-index:20;backdrop-filter:blur(10px);background:rgba(255,255,255,.88);border-bottom:1px solid var(--line)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:72px;gap:1rem}
.brand{display:flex;align-items:center;gap:.6rem;text-decoration:none}
.brand b{font-family:var(--hfont);font-size:1.25rem;letter-spacing:${A ? '.02em' : '.06em'};${A ? '' : 'text-transform:uppercase;font-size:1.05rem'}}
.brand small{display:block;font-size:.7rem;color:var(--muted);letter-spacing:.08em;text-transform:uppercase;margin-top:-2px}
nav.links{display:flex;gap:1.6rem;font-weight:600;font-size:.95rem}
nav.links a{text-decoration:none;color:var(--muted)}nav.links a:hover{color:var(--ink)}
.hero{padding:72px 0 64px}
.hero .grid{display:grid;grid-template-columns:1.1fr .9fr;gap:3rem;align-items:center}
.hero h1{font-size:clamp(2.3rem,5vw,${A ? '3.6rem' : '4.2rem'});margin:.8rem 0 1rem}
.lead{font-size:1.15rem;color:var(--muted);max-width:540px;margin:0 0 1.8rem}
.cta-row{display:flex;flex-wrap:wrap;gap:.8rem}
.facts{display:flex;flex-wrap:wrap;gap:2rem;margin-top:2.4rem;padding-top:1.6rem;border-top:1px solid var(--line)}
.facts b{display:block;font-family:var(--hfont);font-size:1.5rem}
.facts span{font-size:.88rem;color:var(--muted)}
.ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;border-radius:var(--radius);font-size:.85rem;font-weight:600;text-align:center;padding:1rem}
.hero .ph{aspect-ratio:4/5;${A ? 'box-shadow:0 30px 60px -30px rgba(31,111,178,.45)' : ''}}
.hero-media{position:relative}
.badge{position:absolute;left:-18px;bottom:28px;background:#fff;color:var(--ink);border-radius:${A ? '16px' : '4px'};padding:.9rem 1.1rem;box-shadow:0 18px 40px -18px rgba(0,0,0,.35);display:flex;gap:.7rem;align-items:center;max-width:250px;font-size:.85rem}
.badge .dot{width:38px;height:38px;border-radius:50%;background:#25D366;color:#fff;display:grid;place-items:center;flex:none}
.badge b{display:block;font-size:.95rem}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:1.1rem}
.card{border:1px solid var(--line);border-radius:var(--radius);padding:1.4rem;background:#fff;display:flex;flex-direction:column;gap:.55rem;transition:box-shadow .2s,transform .2s}
.card:hover{transform:translateY(-3px);box-shadow:0 18px 40px -24px rgba(0,0,0,.35)}
.card .icon{width:52px;height:52px;border-radius:14px;display:grid;place-items:center;margin-bottom:.3rem}
.card h3{font-size:1.15rem}
.card p{margin:0;color:var(--muted);font-size:.92rem;flex:1}
.price{font-weight:700}
.price small{color:var(--muted);font-weight:600;font-size:.75rem;font-family:var(--bfont)}
.feature .grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center}
.feature{border-radius:${A ? '28px' : '0'};padding:56px}
.feature p{opacity:.85}
.feature ul{list-style:none;padding:0;margin:1.2rem 0 1.8rem;display:grid;gap:.5rem}
.feature li::before{content:"✓";margin-right:.6rem;${A ? '' : 'color:var(--gold)'}}
.feature .ph{aspect-ratio:4/3}
.feature .btn{background:${A ? '#fff' : 'var(--coral)'};color:${A ? 'var(--blue)' : '#fff'}}
.two{display:grid;grid-template-columns:1fr 1fr;gap:3rem}
.list{border:1px solid var(--line);border-radius:var(--radius);background:#fff;overflow:hidden}
.list div{display:flex;justify-content:space-between;padding:.95rem 1.3rem;border-bottom:1px solid var(--line)}
.list div:last-child{border-bottom:0}
.list b{${A ? 'color:var(--blue)' : 'color:var(--blue);font-family:var(--hfont);font-size:1.15rem'}}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;counter-reset:s}
.steps div{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:1.6rem}
.steps .n{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-weight:700;margin-bottom:.9rem}
.steps h3{font-size:1.15rem;margin-bottom:.4rem}.steps p{margin:0;color:var(--muted);font-size:.95rem}
.visit{display:grid;grid-template-columns:1fr 1fr;gap:2rem;align-items:stretch}
.visit .ph{min-height:320px}
.info{display:grid;gap:1.2rem}
.info .row{display:flex;gap:1rem}
.info .row svg{flex:none;margin-top:3px;color:${A ? 'var(--red)' : '#2A9E7E'}}
.hours{width:100%;border-collapse:collapse;font-size:.95rem}
.hours td{padding:.4rem 0;border-bottom:1px dashed var(--line)}.hours td:last-child{text-align:right;font-weight:700}
details{border-bottom:1px solid var(--line);padding:1.1rem 0}
summary{cursor:pointer;font-weight:700;font-size:1.05rem;list-style:none;display:flex;justify-content:space-between;gap:1rem}
summary::after{content:"+";font-size:1.4rem;line-height:1;color:var(--muted)}details[open] summary::after{content:"–"}
details p{color:var(--muted);margin:.6rem 0 0}
.alert{display:flex;gap:.8rem;align-items:center;background:${A ? '#FFF1F2' : '#FFF1EC'};border:1px solid ${A ? '#FFD5DB' : '#F8CDBF'};border-radius:var(--radius);padding:1rem 1.2rem;margin-top:2rem;font-size:.95rem}
footer{padding:56px 0 28px;font-size:.92rem}
footer .grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:2rem;margin-bottom:2rem}
footer h4{color:#fff;margin:0 0 .8rem;font-family:var(--hfont);font-size:1.05rem}
footer a{text-decoration:none}footer p{margin:.3rem 0}
.legal{border-top:1px solid rgba(255,255,255,.12);padding-top:1.2rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;font-size:.8rem;opacity:.8}
.pic{display:block;width:100%;height:100%;object-fit:cover;border-radius:var(--radius)}
.hero-pic{aspect-ratio:4/5;object-position:center 30%;border:1px solid rgba(191,235,221,.5);box-shadow:0 30px 60px -30px rgba(0,0,0,.5)}
.feature .pic{aspect-ratio:4/3}
.fachada{min-height:320px;object-position:center 40%}
.gal{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:1.1rem}
.gal figure{margin:0;position:relative;overflow:hidden;border-radius:var(--radius)}
.gal .pic{aspect-ratio:3/4;border-radius:0;transition:transform .4s}.gal figure:hover .pic{transform:scale(1.03)}
.gal figure:nth-child(2) .pic{object-position:40% center}
.gal figcaption{position:absolute;left:0;right:0;bottom:0;padding:1.6rem 1rem .9rem;color:#fff;font-weight:600;background:linear-gradient(transparent,rgba(20,36,59,.75))}
@media (max-width:760px){.gal{grid-template-columns:1fr}.gal .pic{aspect-ratio:4/3}}
.hero-pic{object-position:55% center !important}
.promos{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.promo{background:#fff;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;display:flex;flex-direction:column}
.promos{grid-template-columns:repeat(4,1fr)}
.zoom{display:block;background:var(--soft);cursor:zoom-in;overflow:hidden}
.promo .pic{aspect-ratio:4/5;border-radius:0;object-fit:cover;object-position:center top;transition:transform .3s}.zoom:hover .pic{transform:scale(1.02)}
.lb{position:fixed;inset:0;z-index:60;background:rgba(10,20,35,.88);display:none;align-items:center;justify-content:center;padding:20px}.lb.on{display:flex}.lb img{max-width:min(92vw,720px);max-height:88vh;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5)}.lb button{position:absolute;top:14px;right:16px;background:#fff;border:0;border-radius:50%;width:44px;height:44px;font-size:1.6rem;cursor:pointer}
.pb{padding:1.2rem 1.3rem 1.4rem;display:flex;flex-direction:column;gap:.6rem;flex:1}
.pb h3{font-size:1.35rem}
.pb ul{margin:0;padding:0 0 0 1.1rem;color:var(--muted);font-size:.92rem;flex:1}
.pp{display:flex;align-items:baseline;gap:.7rem}.pp b{font-family:var(--hfont);font-size:1.9rem;color:var(--blue)}.pp s{color:var(--muted);font-size:.9rem}
.pb .btn{align-self:flex-start;padding:.65rem 1.1rem;font-size:.92rem}
@media (max-width:1100px){.promos{grid-template-columns:repeat(3,1fr)}}@media (max-width:820px){.promos{grid-template-columns:1fr 1fr}}@media (max-width:480px){.promos{gap:.7rem}.pb{padding:.8rem;gap:.4rem}.pb h3{font-size:.98rem}.pp b{font-size:1.4rem}.pb .btn{font-size:.82rem;padding:.55rem .8rem}}
.fab{position:fixed;right:20px;bottom:20px;z-index:30;width:60px;height:60px;border-radius:50%;background:#25D366;color:#fff;display:grid;place-items:center;box-shadow:0 12px 28px -8px rgba(0,0,0,.4)}
.preview{position:fixed;left:16px;bottom:16px;z-index:40;background:#14272A;color:#fff;font:600 .78rem/1.3 system-ui;padding:.55rem .8rem;border-radius:8px;opacity:.88}
@media (max-width:960px){.cards{grid-template-columns:repeat(2,1fr)}.hero .grid,.feature .grid,.two,.visit{grid-template-columns:1fr}.steps{grid-template-columns:1fr}nav.links{display:none}.feature{padding:36px 24px}footer .grid{grid-template-columns:1fr}.hero .ph{aspect-ratio:16/11}.badge{left:12px}}
@media (max-width:520px){.cards{grid-template-columns:1fr}section{padding:64px 0}.top .btn span{display:none}.facts{gap:1.2rem}}
${css}
</style></head>
<body>
<div class="${A ? '' : 'hero-wrap'}">
<header class="top"><div class="wrap">
  <a class="brand" href="#">${A ? logo(...c) : `<img src="${img('logo-icono.png')}" alt="" width="46" height="44" style="border-radius:8px">`}<span><b>ProSalud</b><small>Centro médico de especialidades</small></span></a>
  <nav class="links" aria-label="Principal"><a href="#especialidades">Especialidades</a>${A ? '<a href="#ecografia">Ecografía</a>' : (PROMOS.length ? '<a href="#promociones">Promociones</a>' : '<a href="#instalaciones">Instalaciones</a>')}<a href="#precios">Precios</a><a href="#visitenos">Visítenos</a><a href="#preguntas">Preguntas</a></nav>
  <a class="btn primary" href="${WA}" target="_blank" rel="noopener">${waIcon(18)}<span>Agendar cita</span></a>
</div></header>
</div>
<main>
<section class="hero"${A ? '' : ` style="--bgimg:url('${img('consultorio.jpg')}')"`}><div class="wrap grid">
  <div>
    <span class="eyebrow">${A ? '♥ Cuidamos a toda tu familia' : 'Centro médico de especialidades · Guayaquil'}</span>
    <h1>${A ? 'Tu salud y la de tu familia, <span>en un solo lugar</span>' : 'Atención médica de especialidad, <span>cerca de usted</span>'}</h1>
    <p class="lead">Más de 12 especialidades, ecografía y rayos X en la Cdla. Las Orquídeas. Agende su cita por WhatsApp en minutos, a cualquier hora, con Gia, nuestra asistente virtual.</p>
    <div class="cta-row">
      <a class="btn primary" href="${WA}" target="_blank" rel="noopener">${waIcon()} Agendar por WhatsApp</a>
      <a class="btn ghost" href="#especialidades">Ver especialidades</a>
    </div>
    <div class="facts">
      <div><b>12+</b><span>especialidades</span></div>
      <div><b>24/7</b><span>agendamiento por WhatsApp</span></div>
      <div><b>desde $10</b><span>consulta médica</span></div>
    </div>
  </div>
  ${A ? '' : '<!--'}<div class="hero-media">
    ${A ? photo('Foto del centro o del equipo médico') : pic('consultorio.jpg', 'Consultorio de Centro ProSalud', 'hero-pic')}
    <div class="badge"><span class="dot">${waIcon(20)}</span><div><b>Gia responde al instante</b>Horarios disponibles y confirmación de su cita.</div></div>
  </div>${A ? '' : '-->'}
</div></section>

<section id="especialidades"><div class="wrap">
  <span class="eyebrow">Especialidades</span>
  <h2>Atención completa para cada etapa de la vida</h2>
  <p class="sub">Consultas con cita para que no tenga que esperar. Precios de referencia por consulta.</p>
  <div class="cards">
    ${especialidades.map(([n, d, p]) => `<article class="card"><div class="icon">${ic(n)}</div><h3>${n}</h3><p>${d}</p><div class="price">${p}${/^\$/.test(p) ? ' <small>/ consulta</small>' : ''}</div></article>`).join('\n    ')}
  </div>
</div></section>

${A || !PROMOS.length ? '' : `<section id="promociones" class="band"><div class="wrap">
  <span class="eyebrow">Promociones vigentes</span>
  <h2>Paquetes de promociones en salud</h2>
  <p class="sub">Precios especiales por tiempo limitado. Toque un afiche para verlo completo y escríbanos por WhatsApp para reservar.</p>
  <div class="promos">
    ${PROMOS.map((x, k) => `<article class="promo"><a class="zoom" href="${img(x.f)}" data-i="${k}" target="_blank" rel="noopener" aria-label="Ver afiche: ${x.t}">${pic(x.f, 'Afiche: ' + x.t)}</a><div class="pb"><h3>${x.t}</h3>${x.p ? `<div class="pp"><b>${x.p}</b></div>` : ''}<a class="btn primary" href="${waTo(x.t)}" target="_blank" rel="noopener">${waIcon(16)} ${x.p ? 'Lo quiero' : 'Agendar'}</a></div></article>`).join('\n    ')}
  </div>
</div></section>`}

<section id="ecografia" style="padding-top:${A ? '0' : '88px'}"><div class="wrap">
  <div class="feature"><div class="grid">
    <div>
      <span class="eyebrow" style="${A ? 'background:rgba(255,255,255,.15);color:#fff' : ''}">Nuestro servicio destacado</span>
      <h2>Ecografía con resultados claros y atención cálida</h2>
      <p>Realizamos ecografías obstétricas, ginecológicas, abdominales y de partes blandas con equipo moderno, en un ambiente cómodo y privado.</p>
      <ul><li>Lunes a viernes, de 08:00 a 13:00</li><li>Con cita, sin largas esperas</li><li>Precio según el tipo de estudio</li></ul>
      <a class="btn" href="${WA}" target="_blank" rel="noopener">${waIcon()} Agendar mi ecografía</a>
    </div>
    ${A ? photo('Foto del ecógrafo o de la sala') : pic('promo-ginecologia.jpg', 'Ecografía en Centro ProSalud')}
  </div></div>
</div></section>

${A ? '' : `<section id="instalaciones"><div class="wrap">
  <span class="eyebrow">Nuestras instalaciones</span>
  <h2>Espacios cómodos, limpios y seguros</h2>
  <p class="sub">Consultorios equipados para cada especialidad y un equipo de recepción que le acompaña desde su llegada.</p>
  <div class="gal">
    <figure>${pic('recepcion.jpg', 'Recepción e información de Centro ProSalud')}<figcaption>Recepción e información</figcaption></figure>
    <figure>${pic('consultorio.jpg', 'Consultorio de Centro ProSalud')}<figcaption>Consultorios equipados</figcaption></figure>
    <figure>${pic('optometria.jpg', 'Consultorio de optometría')}<figcaption>Optometría</figcaption></figure>
  </div>
</div></section>`}

<section id="precios" class="band"><div class="wrap two">
  <div>
    <span class="eyebrow">Otros servicios</span>
    <h2>Procedimientos y exámenes</h2>
    <p class="sub">Laboratorio clínico, electrocardiograma, procedimientos menores y certificados en el mismo centro.</p>
    <a class="btn primary" href="${WA}" target="_blank" rel="noopener">${waIcon()} Consultar por WhatsApp</a>
  </div>
  <div class="list">${otros.map(([n, p]) => `<div><span>${n}</span><b>${p}</b></div>`).join('')}</div>
</div></section>

<section id="como"><div class="wrap">
  <span class="eyebrow">Agendar es fácil</span>
  <h2>Su cita en tres pasos</h2>
  <p class="sub">Sin llamadas ni filas. Gia le atiende por WhatsApp las 24 horas, y nuestro equipo de recepción le acompaña cuando lo necesite.</p>
  <div class="steps">
    <div><span class="n">1</span><h3>Escríbanos</h3><p>Envíe «Hola» al 098 416 6423 por WhatsApp.</p></div>
    <div><span class="n">2</span><h3>Elija</h3><p>Escoja la especialidad, el día y la hora que mejor le convengan.</p></div>
    <div><span class="n">3</span><h3>Listo</h3><p>Recibe la confirmación y un recordatorio antes de su cita.</p></div>
  </div>
</div></section>

<section id="visitenos" class="band"><div class="wrap">
  <span class="eyebrow">Visítenos</span>
  <h2>Estamos en la Cdla. Las Orquídeas</h2>
  <div class="visit">
    <div class="info">
      <div class="row"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg><div><b>Dirección</b><br>Cdla. Las Orquídeas, Mz. 1043, Solar 37, frente a Taurus Gym. Guayaquil.<br><a href="${MAPS}" target="_blank" rel="noopener">Cómo llegar en Google Maps →</a></div></div>
      <div class="row"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><div style="flex:1"><b>Horario de atención</b><table class="hours">${horas.map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join('')}</table><small style="color:var(--muted)">Por WhatsApp agendamos las 24 horas.</small></div></div>
      <div class="row"><span style="color:#25D366">${waIcon(22)}</span><div><b>WhatsApp</b><br><a href="${WA}" target="_blank" rel="noopener">098 416 6423</a></div></div>
    </div>
    ${A ? photo('Mapa o foto de la fachada') : pic('fachada.jpg', 'Fachada del Centro de Especialidades Médicas ProSalud', 'fachada')}
  </div>
</div></section>

<section id="preguntas"><div class="wrap" style="max-width:820px">
  <span class="eyebrow">Preguntas frecuentes</span>
  <h2>Resolvemos sus dudas</h2>
  ${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
  <div class="alert"><strong>Emergencias:</strong> llame al <a href="tel:911"><b>911</b></a> (ECU 911).</div>
</div></section>
</main>

<footer><div class="wrap">
  <div class="grid">
    <div><a class="brand" href="#" style="color:#fff">${A ? logo(...c) : `<img src="${img('logo-icono.png')}" alt="" width="46" height="44" style="border-radius:8px;background:#fff">`}<span><b>ProSalud</b><small style="color:#9AA6B2">Centro médico de especialidades</small></span></a>
      <p style="margin-top:1rem;max-width:360px">Atención médica cercana y de calidad para toda la familia en Guayaquil.</p></div>
    <div><h4>Contacto</h4><p><a href="${WA}">WhatsApp 098 416 6423</a></p><p>Cdla. Las Orquídeas, Mz. 1043, Solar 37</p></div>
    <div><h4>Síguenos</h4><p><a href="https://www.facebook.com/share/1FsDvS6d2Z/" target="_blank" rel="noopener">Facebook</a></p><p><a href="https://www.instagram.com/prosaludcentro/" target="_blank" rel="noopener">Instagram</a></p><p><a href="https://www.tiktok.com/@centroprosalud" target="_blank" rel="noopener">TikTok</a></p></div>
  </div>
  <div class="legal"><span>© 2026 Centro ProSalud. Todos los derechos reservados.</span><span><a href="/privacidad">Política de privacidad</a> · <a href="/panel/">Acceso del personal</a></span></div>
</div></footer>
<div class="lb" id="lb" role="dialog" aria-label="Afiche"><button type="button" aria-label="Cerrar">×</button><img alt=""></div>
${SITIO ? '<script src="r.js"></script>' : `<script>${VISOR}</script>`}
<a class="fab" href="${WA}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${waIcon(30)}</a>

</body></html>`;
}
const out = SITIO ? __dirname + '/../site' : process.argv[2];
if (SITIO) {
  fs.mkdirSync(out + '/img', { recursive: true });
  // Los accesos directos antiguos del panel (/#/…) llevan al panel, que ahora está en /panel/
  // robots.txt y sitemap.xml para que Google encuentre la web (el panel y la API no se indexan)
  fs.writeFileSync(out + '/robots.txt', `User-agent: *\nAllow: /\nDisallow: /panel/\nDisallow: /api/\n\nSitemap: ${URL_WEB}sitemap.xml\n`);
  fs.writeFileSync(out + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${URL_WEB}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n</urlset>\n`);
  fs.writeFileSync(out + '/r.js', "if (location.hash.indexOf('#/') === 0) location.replace('/panel/' + location.hash);\n" + VISOR + "\n");
}
fs.writeFileSync(out + (SITIO ? '/index.html' : '/prosalud-web-vista-previa.html'), page('B'));
if (SITIO) for (const f of usadas) fs.copyFileSync(IMG + f, out + '/img/' + f);
console.log('ok');
