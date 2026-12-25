import { find } from './find.js';

const $ = (id) => document.getElementById(id);
const make = (tag, props = {}, ...children) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
};
const CLOUDS = { aws: 'AWS', azure: 'Azure', google: 'Google Cloud' };
const services = await (await fetch('services.json')).json();
let group = 'All';
$('query').value = new URLSearchParams(location.search).get('q') ?? '';

function show() {
  const found = find(services, $('query').value, group);
  $('rows').replaceChildren(...found.map((service) => make('article', { className: 'row' },
    make('h2', { textContent: service.job }),
    ...Object.entries(CLOUDS).map(([key, cloud]) => make('p', { className: key }, make('b', { textContent: cloud }), service[key].join(' or '))))));
  $('count').textContent = found.length === services.length ? `${found.length} jobs` : found.length ? `${found.length} of ${services.length} jobs` : 'No match. Try one simple word, such as "files" or "login".';
  for (const button of $('groups').children) button.setAttribute('aria-pressed', button.textContent === group);
}
$('groups').append(...['All', ...new Set(services.map((s) => s.group))].map((name) =>
  make('button', { type: 'button', textContent: name, onclick: () => { group = name; show(); } })));
$('query').oninput = show;
show();
