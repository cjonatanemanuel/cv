// ==========================================================
// Botón de modo oscuro
// - Si la persona nunca eligió, se usa la preferencia del sistema.
// - Al tocar el botón, se guarda la elección en localStorage.
// ==========================================================
const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function currentTheme() {
  return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
}

function paint() {
  const dark = currentTheme() === 'dark';
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
  themeMeta.setAttribute('content', dark ? '#1f2d28' : '#f6f8fb');
}

toggle.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('tema', next);
  } catch (e) {
    // Si el navegador bloquea localStorage, el tema igual cambia en esta visita
  }
  paint();
});

systemDark.addEventListener('change', paint);
paint();

// ==========================================================
// Formulario de mail con EmailJS
// ==========================================================
const dialog = document.querySelector('.mail-dialog');
const form = document.querySelector('.mail-form');
const statusMsg = form.querySelector('.form-status');
const sendBtn = form.querySelector('.send');
const config = window.EMAILJS_CONFIG || {};
const configured = window.emailjs && config.publicKey && !config.publicKey.startsWith('TU_');

if (configured) emailjs.init({ publicKey: config.publicKey });

document.querySelectorAll('[data-open-form]').forEach((btn) => {
  btn.addEventListener('click', () => {
    dialog.showModal();
    form.nombre.focus();
  });
});

dialog.querySelector('[data-close-form]').addEventListener('click', () => dialog.close());

// Cerrar al tocar fuera del formulario
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

function showStatus(text, type) {
  statusMsg.textContent = text;
  statusMsg.className = `form-status ${type}`;
}

function validate() {
  let firstInvalid = null;
  ['nombre', 'email', 'mensaje'].forEach((name) => {
    const field = form[name];
    const ok = field.value.trim() !== '' && field.checkValidity();
    field.setAttribute('aria-invalid', String(!ok));
    if (!ok && !firstInvalid) firstInvalid = field;
  });
  return firstInvalid;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  // Si el campo trampa tiene algo, lo completó un bot
  if (form.sitio_web.value) return;

  const invalid = validate();
  if (invalid) {
    showStatus('Completá tu nombre, un mail válido y el mensaje.', 'error');
    invalid.focus();
    return;
  }

  if (!configured) {
    showStatus('El formulario todavía no está conectado. Escribime a cjonatanemanuel@gmail.com.', 'error');
    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = 'Enviando…';
  showStatus('', '');

  try {
    await emailjs.send(config.serviceId, config.templateId, {
      nombre: form.nombre.value.trim(),
      email: form.email.value.trim(),
      mensaje: form.mensaje.value.trim()
    });
    form.reset();
    showStatus('¡Mensaje enviado! Te respondo a la brevedad.', 'ok');
  } catch (error) {
    showStatus('No se pudo enviar. Probá de nuevo o escribime a cjonatanemanuel@gmail.com.', 'error');
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = 'Enviar mensaje';
  }
});
