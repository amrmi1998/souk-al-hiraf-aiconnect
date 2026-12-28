const grid = document.querySelector('#product-grid');
const count = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const searchInput = document.querySelector('#search');
const categorySelect = document.querySelector('#category');
const budgetSelect = document.querySelector('#budget');
const stockInput = document.querySelector('#stock');
const occasionSelect = document.querySelector('#occasion');

// Same dialect aliases the MCP search uses, so manual search understands them too.
const QUERY_ALIASES = { فخار: 'خزف', هديه: 'هدية', بيت: 'بيت جديد', جواز: 'زفاف', فرح: 'زفاف', سفرة: 'عزومة', سفره: 'عزومة' };

const toast = document.querySelector('#ask-toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 4500);
}

// aiconnect-chat has no public prefill/send API (attributes + show/hide only),
// so copy the question and take the visitor to the chat to paste it.
async function askAssistant(question) {
  let copied = false;
  try {
    await navigator.clipboard.writeText(question);
    copied = true;
  } catch { /* clipboard may need permission; the toast still shows the question */ }
  document.querySelector('#assistant').scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(copied
    ? 'اتنسخ سؤالك — الصقه في محادثة المساعد واضغط إرسال.'
    : `اسأل المساعد: «${question}»`);
}

const palettes = [
  ['#0d5c63', '#083f45'],
  ['#b6532f', '#7e341f'],
  ['#8a6420', '#5f430f'],
  ['#315c8c', '#1d3d61'],
  ['#6d4c7d', '#463052'],
  ['#2f6b4f', '#1d4935'],
];

let products = [];

function formatPrice(value) {
  return `${new Intl.NumberFormat('ar-EG').format(value)} جنيه`;
}

function normalize(value) {
  return value
    .toLocaleLowerCase('ar-EG')
    .replace(/[ً-ٰٟ]/g, '')
    .replace(/[إأآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

function productCard(product, index) {
  const article = document.createElement('article');
  article.className = 'product-card';

  const visual = document.createElement('div');
  visual.className = 'product-visual';
  const image = document.createElement('img');
  image.src = `/images/${product.id}.jpg`;
  image.alt = product.name;
  image.loading = 'lazy';
  visual.append(image);

  const body = document.createElement('div');
  body.className = 'product-body';

  const meta = document.createElement('div');
  meta.className = 'product-meta';
  meta.innerHTML = `<span></span><span></span>`;
  meta.children[0].textContent = product.category;
  meta.children[1].textContent = product.city;

  const title = document.createElement('h3');
  title.textContent = product.name;

  const description = document.createElement('p');
  description.textContent = product.description;

  const facts = document.createElement('ul');
  facts.className = 'product-facts';
  for (const fact of [product.maker, ...product.materials, `تجهيز ${product.leadTimeDays} أيام`]) {
    const item = document.createElement('li');
    item.textContent = fact;
    facts.append(item);
  }

  const priceRow = document.createElement('div');
  priceRow.className = 'price-row';
  const price = document.createElement('span');
  price.className = 'price';
  price.textContent = formatPrice(product.priceEGP);
  const stock = document.createElement('span');
  stock.className = product.inStock ? 'stock' : 'stock out';
  stock.textContent = product.inStock ? 'متاح الآن' : 'غير متاح حاليًا';
  priceRow.append(price, stock);

  const ask = document.createElement('button');
  ask.type = 'button';
  ask.className = 'ask-button';
  ask.textContent = 'اسأل المساعد عنها';
  ask.setAttribute('aria-label', `اسأل المساعد عن ${product.name}`);
  ask.addEventListener('click', () =>
    askAssistant(`كلمني عن «${product.name}»: سعرها وخامتها ومدة تجهيزها، وتنفع هدية؟`));

  body.append(meta, title, description, facts, priceRow, ask);
  article.append(visual, body);
  return article;
}

function render() {
  const rawQuery = searchInput.value.trim();
  const query = normalize(QUERY_ALIASES[rawQuery] ?? QUERY_ALIASES[normalize(rawQuery)] ?? rawQuery);
  const occasion = occasionSelect.value;
  const category = categorySelect.value;
  const budget = budgetSelect.value ? Number(budgetSelect.value) : Infinity;
  const stockOnly = stockInput.checked;

  const visible = products.filter((product) => {
    const haystack = normalize(
      [product.name, product.category, product.maker, product.city, ...product.materials, ...product.occasions].join(' '),
    );
    return (
      (!query || haystack.includes(query)) &&
      (!category || product.category === category) &&
      (!occasion || product.occasions.includes(occasion)) &&
      product.priceEGP <= budget &&
      (!stockOnly || product.inStock)
    );
  });

  grid.replaceChildren(...visible.map(productCard));
  count.textContent = `${new Intl.NumberFormat('ar-EG').format(visible.length)} من ${new Intl.NumberFormat('ar-EG').format(products.length)} منتج`;
  emptyState.hidden = visible.length !== 0;
}

async function loadProducts() {
  try {
    const response = await fetch('/api/products');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    products = data.products;

    for (const category of [...new Set(products.map((product) => product.category))].sort()) {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      categorySelect.append(option);
    }
    for (const occasion of [...new Set(products.flatMap((product) => product.occasions))].sort()) {
      const option = document.createElement('option');
      option.value = occasion;
      option.textContent = occasion;
      occasionSelect.append(option);
    }
    render();
  } catch (error) {
    count.textContent = 'تعذر تحميل المنتجات';
    emptyState.hidden = false;
    emptyState.textContent = 'تعذر تحميل الكتالوج. تأكد أن خادم النموذج يعمل ثم حدّث الصفحة.';
    console.error(error);
  }
}

for (const control of [searchInput, categorySelect, occasionSelect, budgetSelect, stockInput]) {
  control.addEventListener('input', render);
  control.addEventListener('change', render);
}

if (window.top !== window) {
  document.querySelector('.frame-notice').hidden = false;
}

window.setTimeout(() => {
  if (!customElements.get('aiconnect-chat')) {
    document.querySelector('#chat-fallback').hidden = false;
  }
}, 8000);

void loadProducts();

for (const chip of document.querySelectorAll('.chip')) {
  chip.addEventListener('click', () => askAssistant(chip.dataset.question));
}

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');
navToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
});
siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});
