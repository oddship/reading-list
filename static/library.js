function loadXEmbeds() {
  var cards = document.querySelectorAll('[data-x-embed]');
  if (!cards.length) return;
  cards.forEach(function(card) {
    if (card.getAttribute('data-x-loaded') === 'true') return;
    var id = card.getAttribute('data-tweet-id');
    var url = card.getAttribute('data-tweet-url');
    if (!id || !url) return;
    var blockquote = document.createElement('blockquote');
    blockquote.className = 'twitter-tweet';
    blockquote.setAttribute('data-dnt', 'true');
    blockquote.setAttribute('data-conversation', 'none');
    const text = document.createElement('p');
    const link = document.createElement('a');
    link.href = url;
    link.textContent = 'View this post on X';
    text.append(link);
    blockquote.append(text);
    card.appendChild(blockquote);
    card.setAttribute('data-x-loaded', 'true');
  });
  if (!document.getElementById('twitter-wjs')) {
    var script = document.createElement('script');
    script.id = 'twitter-wjs';
    script.async = true;
    script.defer = true;
    script.src = 'https://platform.x.com/widgets.js';
    script.charset = 'utf-8';
    document.body.appendChild(script);
  } else if (window.twttr && window.twttr.widgets) {
    window.twttr.widgets.load();
  }
}
function enableXEmbeds() {
  saveSetting('x-embeds-consent', 'true');
  loadXEmbeds();
}
document.addEventListener('DOMContentLoaded', function() {
  if (readSetting('x-embeds-consent') === 'true') {
    loadXEmbeds();
  }
  document.querySelectorAll('[data-x-consent-button]').forEach(function(button) {
    button.addEventListener('click', enableXEmbeds);
  });
});

const toggle = document.querySelector('#mobile-menu-toggle');
const nav = document.querySelector('#nav-menu');
function menu(open) {
  nav.classList.toggle('mobile-menu-open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  if (open) nav.querySelector('a').focus();
}
toggle.onclick = () => menu(!nav.classList.contains('mobile-menu-open'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && !nav.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('mobile-menu-open')) {
    menu(false);
    toggle.focus();
  }
});

const dialog = document.querySelector('dialog');
const query = dialog.querySelector('input');
const topic = dialog.querySelector('#topic');
const collection = dialog.querySelector('#collection');
const results = dialog.querySelector('#results');
const message = dialog.querySelector('#status');
let entries;
let loading;

async function catalog() {
  let template = document.getElementById('catalog');
  if (!template) {
    const response = await fetch('/tags/');
    if (!response.ok) throw Error('Catalog unavailable');
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    template = doc.getElementById('catalog');
  }
  entries = Array.from(template.content.querySelectorAll('a'), link => ({
    url: link.getAttribute('href'), title: link.firstElementChild.textContent,
    ...link.dataset, tags: link.dataset.tags.split(',').filter(Boolean),
    text: `${link.textContent} ${link.dataset.tags} ${link.dataset.date}`.toLowerCase()
  })).sort((a,b) => b.date.localeCompare(a.date));
  const tags = new Set(entries.flatMap(item => item.tags));
  for (const tag of [...tags].sort()) {
    const label = tag.split('-').map(word => ['ai','llm'].includes(word) ? word.toUpperCase() : word[0].toUpperCase()+word.slice(1)).join(' ');
    topic.add(new Option(label, tag));
  }
}

function render() {
  if (!entries) return;
  const words = query.value.toLowerCase().trim().split(/\s+/);
  const matches = entries.filter(item => (!collection.value || collection.value === item.kind)
    && (!topic.value || item.tags.includes(topic.value)) && words.every(word => item.text.includes(word)));
  message.textContent = matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'} · Newest first` : 'No matches. Try fewer words or reset the filters.';
  results.replaceChildren();
  results.scrollTop = 0;
  let offset = 0;
  function more() {
    for (const item of matches.slice(offset, offset+25)) {
      const link = document.createElement('a');
      link.href = item.url;
      const meta = document.createElement('small');
      meta.textContent = `${item.date} · ${item.kind === 'notes' ? 'Note' : 'Digest'}`;
      link.append(meta,item.title);
      results.append(link);
    }
    offset += 25;
    if (offset < matches.length) {
      const button = document.createElement('button');
      button.textContent = 'More results ↓';
      button.onclick = () => {
        const last = button.previousElementSibling;
        button.remove();
        more();
        last.nextElementSibling.focus();
      };
      results.append(button);
    }
  }
  more();
}

async function search({kind='',tag=''} = {}) {
  dialog.showModal();
  query.select();
  collection.value = kind;
  if (!entries) {
    message.textContent = 'Loading archive…';
    try { await (loading ||= catalog()); }
    catch {
      loading = null;
      message.textContent = 'Could not load the archive. Close search and try again.';
      return;
    }
  }
  topic.value = tag;
  render();
}
for (const button of document.querySelectorAll('[data-search]')) {
  button.onclick = () => search(button.dataset);
}
document.addEventListener('keydown', event => {
  const shortcut = (event.ctrlKey || event.metaKey) ? event.key === 'k' : event.key === '/';
  if (shortcut && !dialog.open && !event.altKey) {
    menu(false);
    event.preventDefault();
    search();
  }
});
dialog.addEventListener('input', render);
dialog.querySelector('#reset').onclick = () => {
  query.value = collection.value = topic.value = '';
  query.focus();
  render();
};
