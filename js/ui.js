/* Small DOM helpers shared by every screen. */

const view = document.getElementById('view');
const toastEl = document.getElementById('toast');

export function render(templateId) {
  const tpl = document.getElementById(templateId);
  if (!tpl) throw new Error(`Missing template: ${templateId}`);
  view.replaceChildren(tpl.content.cloneNode(true));
  window.scrollTo({ top: 0 });
  return view;
}

export const $ = (id) => document.getElementById(id);

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

let toastTimer = null;
export function toast(message, ms = 2600) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, ms);
}

export function setTitle(text) {
  $('brandTitle').textContent = text;
}

export function setBack(handler) {
  const btn = $('navBack');
  btn.hidden = !handler;
  btn.onclick = handler || null;
}

export function setDuePill(count) {
  const pill = $('duePill');
  if (!count) {
    pill.hidden = true;
    return;
  }
  pill.hidden = false;
  pill.textContent = `${count} due`;
}

export function stat(value, label) {
  const box = el('div', 'stat');
  box.append(el('b', null, String(value)), el('span', null, label));
  return box;
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* Cancellable pause — listen mode needs to abort a think-time gap when the
   user hits next. */
export function interruptibleSleep(ms) {
  let timer = null;
  let cancel = () => {};
  const promise = new Promise((resolve) => {
    timer = setTimeout(() => resolve('done'), ms);
    cancel = () => {
      clearTimeout(timer);
      resolve('cancelled');
    };
  });
  return { promise, cancel };
}

export function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = String(text ?? '');
  return div.innerHTML;
}

export function downloadFile(filename, content, type = 'application/json') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function pickFile(accept) {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = () => resolve({ name: file.name, text: String(reader.result) });
      reader.onerror = () => resolve(null);
      reader.readAsText(file);
    };
    input.click();
  });
}
