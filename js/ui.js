// Small DOM helpers. No framework — the app is a handful of screens and a
// study loop, and a build step would only get between you and editing it.

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'html') node.innerHTML = value;
    else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (value === true) node.setAttribute(key, '');
    else if (value !== false && value != null) node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) {
    if (child == null || child === false) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

export function template(id) {
  const tpl = document.getElementById(id);
  if (!tpl) throw new Error(`Missing template: ${id}`);
  return tpl.content.cloneNode(true);
}

export function render(node) {
  const view = $('#view');
  view.replaceChildren(node);
  view.scrollTop = 0;
  window.scrollTo(0, 0);
  return view;
}

let toastTimer;
export function toast(message, { error = false, ms = 3200 } = {}) {
  const node = $('#toast');
  node.textContent = message;
  node.classList.toggle('error', error);
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.hidden = true; }, ms);
}

/** Promise-based confirm/prompt so flows read top-to-bottom. */
export function modal({ title, body, fields = [], confirmLabel = 'OK', danger = false }) {
  return new Promise((resolve) => {
    const inputs = fields.map((f) => el('input', {
      type: 'text',
      value: f.value || '',
      placeholder: f.placeholder || '',
      autocomplete: 'off',
    }));

    const close = (value) => { backdrop.remove(); resolve(value); };

    const box = el('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' }, [
      el('h2', { text: title }),
      body ? el('p', { class: 'muted', text: body }) : null,
      ...fields.map((f, i) => el('label', { class: 'field' }, [
        el('span', { class: 'field-label', text: f.label }),
        inputs[i],
      ])),
      el('div', { class: 'row' }, [
        el('button', {
          class: 'btn btn-ghost',
          type: 'button',
          onclick: () => close(null),
        }, ['Cancel']),
        el('button', {
          class: `btn ${danger ? 'btn-danger' : 'btn-primary'}`,
          type: 'button',
          onclick: () => close(fields.length ? inputs.map((i) => i.value) : true),
        }, [confirmLabel]),
      ]),
    ]);

    const backdrop = el('div', {
      class: 'modal-backdrop',
      onclick: (e) => { if (e.target === backdrop) close(null); },
    }, [box]);

    document.body.append(backdrop);
    (inputs[0] || box.querySelector('.btn-primary, .btn-danger'))?.focus();

    backdrop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close(null);
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        close(fields.length ? inputs.map((i) => i.value) : true);
      }
    });
  });
}

export function confirmAction(title, body, { confirmLabel = 'Confirm', danger = true } = {}) {
  return modal({ title, body, confirmLabel, danger }).then(Boolean);
}

/**
 * A menu of named actions. Resolves with the chosen action's `value`, or null
 * if dismissed. Each option is { value, label, danger? }.
 */
export function chooseAction({ title, body, options }) {
  return new Promise((resolve) => {
    const close = (value) => { backdrop.remove(); resolve(value); };

    const box = el('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' }, [
      el('h2', { text: title }),
      body ? el('p', { class: 'muted', text: body }) : null,
      el('div', { class: 'choice-list' }, options.map((opt) => el('button', {
        class: `btn ${opt.danger ? 'btn-danger' : 'btn-ghost'}`,
        type: 'button',
        onclick: () => close(opt.value),
      }, [opt.label]))),
      el('div', { class: 'row' }, [
        el('button', { class: 'btn btn-ghost', type: 'button', onclick: () => close(null) }, ['Cancel']),
      ]),
    ]);

    const backdrop = el('div', {
      class: 'modal-backdrop',
      onclick: (e) => { if (e.target === backdrop) close(null); },
    }, [box]);

    document.body.append(backdrop);
    box.querySelector('.btn')?.focus();
    backdrop.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(null); });
  });
}

export function relativeTime(timestamp) {
  const diff = Date.now() - timestamp;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}

export function dueLabel(due) {
  const diff = due - Date.now();
  if (diff <= 0) return 'due now';
  const days = Math.ceil(diff / 86400000);
  if (days <= 1) return 'due today';
  return `in ${days}d`;
}

export function download(filename, text) {
  const blob = new Blob([text], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = el('a', { href: url, download: filename });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function pickFile(accept = 'application/json') {
  return new Promise((resolve) => {
    const input = el('input', { type: 'file', accept });
    input.style.display = 'none';
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      input.remove();
      if (!file) { resolve(null); return; }
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => resolve(null);
      reader.readAsText(file);
    });
    document.body.append(input);
    input.click();
  });
}

export const TYPE_LABELS = {
  qa: 'Question',
  def: 'Definition',
  concept: 'Concept',
  list: 'List',
  cloze: 'Fill in the blank',
};
