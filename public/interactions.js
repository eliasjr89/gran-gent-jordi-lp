(() => {
  const root = document.querySelector('#cartel');
  if (!root) return;
  if (location.pathname === '/' && ['#jordi', '#eventos-privados'].includes(location.hash)) {
    location.replace('/jordi-lp/' + location.hash);
    return;
  }
  const config = JSON.parse(root.dataset.settings);
  const nav = root.querySelector('nav');
  const menu = root.querySelector('.menu');
  const dialog = root.querySelector('dialog');
  const form = dialog.querySelector('form');
  const submit = form.querySelector('[type="submit"]');
  const status = dialog.querySelector('.status');
  const endpoint = config.formEndpoint || (config.email
    ? 'https://formsubmit.co/ajax/' + encodeURIComponent(config.email)
    : '');
  const artist = location.pathname.startsWith('/jordi-lp');
  const date = form.elements.fecha;
  const pending = form.elements.sinfecha;
  function message() {
    const data = new Map(Array.from(form.elements).map(field => [field.name, field.value]));
    const lines = [artist ? 'Hola, Jordi. Estoy preparando un evento privado.' : 'Hola, Jordi. Quisiera consultar disponibilidad de Gran Gent.'];
    if (data.get('nombre')?.trim()) lines.push('Nombre: ' + data.get('nombre').trim());
    if (data.get('entidad')?.trim()) lines.push('Entidad / organización: ' + data.get('entidad').trim());
    if (data.get('tipo')) lines.push('Tipo de evento: ' + data.get('tipo'));
    if (data.get('localidad')?.trim()) lines.push('Localidad: ' + data.get('localidad').trim());
    if (pending.checked) lines.push('Todavía sin fecha.');
    else if (date.value) lines.push('Fecha aproximada: ' + date.value.split('-').reverse().join('/'));
    if (data.get('publico')?.trim()) lines.push('Público / celebración: ' + data.get('publico').trim());
    if (data.get('mensaje')?.trim()) lines.push(data.get('mensaje').trim());
    return lines.join('\n');
  }
  let customMessage = false;
  function renderPreview(event) {
    date.disabled = pending.checked;
    date.required = !pending.checked;
    const preview = dialog.querySelector('#message-text');
    if (event?.target === preview) customMessage = true;
    if (preview && !customMessage) preview.value = message();
  }
  form.addEventListener('input', renderPreview);
  renderPreview();
  function track(action, source) {
    (window.dataLayer ||= []).push({event: action, vista: artist ? 'jordi_lp' : 'gran_gent', origen: source});
  }
  root.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.classList.contains('dossier')) track('clic_descarga_dossier', 'programacion');
    if (link.hostname === 'api.whatsapp.com') {
      const source = link.closest('.hero-links') ? 'portada' : link.closest('.private-events') ? 'eventos_privados' : link.closest('#contacto') ? 'contacto' : 'flotante';
      if (source === 'portada') track('consultar_disponibilidad', source);
      track('clic_whatsapp', source);
    }
  });
  function toggleMenu(open) {
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? 'Cerrar menú' : 'Abrir menú');
  }
  menu.onclick = () => { const open = !nav.classList.contains('open'); toggleMenu(open); if (open) nav.querySelector('a')?.focus(); };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false); menu.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!nav.contains(e.target) && !menu.contains(e.target)) toggleMenu(false);
  });
  const links = [...nav.querySelectorAll('a')];
  function markActive(hash) {
    links.forEach(link => {
      if (link.hash === hash) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  const sections = links.map(link => document.querySelector(link.hash)).sort((a,b) => a.offsetTop-b.offsetTop);
  function currentSection() {
    const section = sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .3).pop();
    if (section) markActive(scrollY+innerHeight>=document.documentElement.scrollHeight-2 ? '#contacto' : '#'+section.id);
  }
  addEventListener('scroll',currentSection,{passive:true}); currentSection();
  const photos = [...root.querySelectorAll('main img')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function updatePhotos() {
    frame = 0;
    photos.forEach(photo => {
      const { top, bottom, height } = photo.getBoundingClientRect();
      const fadeDistance = Math.min(height * .45, innerHeight * .22);
      const visible = Math.max(0, Math.min(1, Math.min(bottom, innerHeight - top) / Math.max(1, fadeDistance)));
      photo.style.opacity = String(1 - (1 - visible) ** 2);
    });
  }
  function queuePhotos() {
    if (!motion.matches && !frame) frame = requestAnimationFrame(updatePhotos);
  }
  function setMotion() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (motion.matches) photos.forEach(photo => photo.style.removeProperty('opacity'));
    else queuePhotos();
  }
  addEventListener('scroll', queuePhotos, {passive: true});
  addEventListener('resize', queuePhotos);
  addEventListener('load', queuePhotos);
  motion.addEventListener('change', setMotion);
  document.fonts.ready.then(queuePhotos);
  setMotion();
  let opener;
  function openBooking(button) {
    opener = button;
    dialog.showModal();
    dialog.querySelector('input, select, textarea')?.focus();
  }
  nav.addEventListener('click',e => {
    const link = e.target.closest('a');
    if (!link) return;
    const mobile = getComputedStyle(menu).display !== 'none';
    toggleMenu(false); markActive(link.hash);
    if (link.hash === '#contacto') openBooking(mobile ? menu : link);
  });
  root.querySelector('.form-link').onclick = e => openBooking(e.currentTarget);
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  dialog.addEventListener('click',e => {
    const rect = dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)) dialog.close();
  });
  form.onsubmit = async e => {
    if (!endpoint) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      track('clic_whatsapp', 'formulario');
      const text = dialog.querySelector('#message-text')?.value ?? message();
      location.href = 'https://api.whatsapp.com/send?phone=' + encodeURIComponent(config.whatsapp)
        + '&text=' + encodeURIComponent(text);
      return;
    }
    e.preventDefault();
    if (submit.disabled || !form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    submit.disabled=true; status.textContent='Enviando consulta…';
    try {
      const payload = config.formEndpoint ? data : {
        ...data, email: data.correo, _subject: 'Gran Gent · Nueva consulta de contratación'
      };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw Error();
      if (!config.formEndpoint) {
        const result = await response.json();
        if (String(result.success) !== 'true' || /activat|confirm your email/i.test(result.message || '')) throw Error();
      }
      form.reset(); renderPreview(); status.textContent='Tu consulta se ha enviado correctamente.';
    } catch { status.textContent='No se ha podido enviar. Conservamos tu mensaje para que puedas reintentarlo.'; }
    finally { submit.disabled=false; }
  };
  if (!endpoint) {
    form.addEventListener('formdata', ({ formData }) => {
      const text = formData.get('text');
      for (const key of [...formData.keys()]) formData.delete(key);
      formData.set('phone', config.whatsapp);
      formData.set('text', text);
    });
  }
})();
