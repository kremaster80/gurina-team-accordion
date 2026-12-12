'use strict';

const config = {
  socials: [],
  managerUrl: '',
  earlyBooking: true // Set false when preliminary booking ends; regular prices remain.
};

const plans = [
  {
    id:'full',
    title:'Полное сопровождение',
    price:'15 000 ₽',
    early:'13 000 ₽',
    items:[
      "Индивидуальный протокол под запрос",
      "Расчёт БЖУ и его корректировка под форму раз в 12–14 дней",
      "Ежедневная проверка дневника питания",
      "Ежедневная обратная связь",
      "Проверка техники с каждой тренировки",
      "Онлайн-растяжка 1 раз в неделю",
      "Видеоматериалы с техникой",
      "Корректировка техники и развёрнутая обратная связь с каждой тренировки",
      "Прямые эфиры от Виктории 2 раза в месяц",
      "Ежемесячные челленджи с призами за лучший результат",
      "Полезные файлы, облегчающие внедрение рекомендаций в Вашу жизнь"
    ],
    highlight:"Всё сопровождение происходит под наблюдением Виктории в одном чате с тренером"
  },
  {
    id:'light',
    title:'Сопровождение Лайт',
    price:'10 000 ₽',
    early:'8 000 ₽',
    items:[
      "Индивидуальный протокол под запрос",
      "Расчёт БЖУ и его корректировка под форму один раз в 14 дней",
      "Обратная связь 2 раза в неделю на возникающие вопросы",
      "Проверка техники 10–12 видео раз в неделю",
      "Онлайн-растяжка 1 раз в неделю",
      "Видеоматериалы с техникой",
      "Корректировка техники и развёрнутая обратная связь до 10 видео 1 раз в неделю",
      "Прямые эфиры от Виктории 2 раза в месяц",
      "Ежемесячные челленджи с призами за лучший результат",
      "Полезные файлы, облегчающие внедрение рекомендаций в Вашу жизнь",
      "Каждая корректировка БЖУ и рекомендаций проходит через личный отчёт Виктории от Вашего тренера"
    ],
    no:[
      "Проверка и корректировка техники с каждой тренировки",
      "Ежедневная обратная связь",
      "Ежедневная проверка дневника питания (на данном тарифе Вы ведёте дневник питания самостоятельно)",
      "Всё сопровождение происходит под наблюдением Виктории в одном чате с тренером"
    ]
  },
  {
    id:'home',
    title:'Я дома',
    price:'12 000 ₽',
    early:'10 000 ₽',
    items:[
      "Групповые онлайн-тренировки с тренером в живом формате 2 раза в неделю (при желании Вы можете приобрести за отдельную плату индивидуальные тренировки)",
      "Расчёт БЖУ и его корректировка под форму раз в 12–14 дней",
      "Ежедневная проверка дневника питания",
      "Ежедневная обратная связь",
      "Онлайн-растяжка 1 раз в неделю",
      "Прямые эфиры от Виктории 2 раза в месяц",
      "Ежемесячные челленджи с призами за лучший результат",
      "Полезные файлы, облегчающие внедрение рекомендаций в Вашу жизнь",
      "Каждая корректировка БЖУ и рекомендаций проходит через личный отчёт Виктории от Вашего тренера"
    ]
  }
];

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

// Concise comparisons in collapsed cards; exact complete terms in expanded cards.
// Removed redundant Full check and the Light 10–12 video check per latest client feedback.
const orders = [[7,3,0,1,2,6,5,8,9,10],[10,6,2,0,1,5,4,7,8,9],[8,0,3,1,2,4,5,6,7]];
const sharedChat = "Общий чат единомышленников, где будут проходить прямые эфиры от Виктории, челленджи и общение друг с другом, а личная информация будет только в чате с тренерами";
const previewLines = [
  [
    "Контроль Виктории в чате",
    "Коррекция техники",
    "Ежедневная обратная связь"
  ],
  [
    "Отчёт тренера для Виктории",
    "Коррекция: до 10 видео/нед.",
    "Обратная связь 2 раза в неделю"
  ],
  [
    "Онлайн-тренировки 2 раза в неделю",
    "Ежедневная обратная связь",
    "Ежедневная проверка дневника"
  ]
];
// Only advertise a discount after the current seat count is verified.
let showEarly = false;
document.querySelector('#offer-info').hidden = true;
function feature(text, included = true) {
  const line = el('li', 'feature' + (included ? '' : ' excluded'));
  const mark = el('span', 'mark', included ? '✓' : '✕');
  mark.setAttribute('aria-label', included ? 'Входит' : 'Не входит');
  line.append(mark, el('span', 'feature-text', text));
  return line;
}
function priceBlock(plan) {
  const price = el('span', 'plan-card-pricing');
  if (showEarly && plan.early) {
    const regular = el('s', 'plan-regular-amount', plan.price);
    regular.setAttribute('aria-label', 'Основная стоимость ' + plan.price);
    price.append(regular, el('strong', 'plan-price', plan.early));
  } else price.append(el('strong', 'plan-price', plan.price));
  return price;
}
function disclosure(index) {
  const plan = plans[index];
  const card = el('details', 'tariff-disclosure');
  const summary = el('summary','tariff-summary');
  const heading = el('span','plan-card-title',plan.title);
  const titleRow = el('span','plan-title-row');
  titleRow.append(heading,priceBlock(plan));
  const terms = [...(plan.highlight ? [plan.highlight] : []),...orders[index].map(i=>plan.items[i])];
  // The preview summarizes differences, never replacing the original terms.
  const preview = el('span','plan-preview');
  for(const text of previewLines[index]) {
    const item = el('span','feature');
    const mark = el('span','mark','✓');
    mark.setAttribute('aria-label','Входит');
    item.append(mark,el('span','feature-text',text));
    preview.append(item);
  }
  const status = el('span','disclosure-status');
  const label = el('span','disclosure-label','Подробнее о тарифе');
  const arrow = el('span','disclosure-chevron');
  arrow.setAttribute('aria-hidden','true');
  status.append(label,arrow);
  summary.append(titleRow,preview,status);
  const panel = el('div','disclosure-panel');
  const list = el('ul','plan-features');
  for(const text of terms) {
    list.append(feature(text));
    if(text === 'Ежемесячные челленджи с призами за лучший результат') list.append(feature(sharedChat));
  }
  panel.append(list);
  if (plan.no?.length) {
    const excluded = el('div','excluded-section');
    excluded.append(el('h3','excluded-title','Не входит в тариф'));
    const noList = el('ul','plan-features');
    for(const text of plan.no) noList.append(feature(text,false));
    excluded.append(noList);
    panel.append(excluded);
  }
  const collapse = el('button','collapse-bottom');
  collapse.type = 'button';
  const collapseArrow = el('span','disclosure-chevron');
  collapseArrow.setAttribute('aria-hidden','true');
  collapse.append(el('span','collapse-label','Свернуть условия'),collapseArrow);
  panel.append(collapse);
  card.append(summary,panel);
  let animation = null, expanded = false;
  function paint(value) {
    expanded = value;
    card.dataset.expanded = String(value);
    preview.hidden = value;
    label.textContent = value ? 'Свернуть условия' : 'Подробнее о тарифе';
  }
  function toggle(value) {
    const from = panel.getBoundingClientRect().height;
    if(animation) { animation.cancel(); animation = null; }
    paint(value);
    if(value) card.open = true;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches || !panel.animate) {
      card.open = value; return;
    }
    const to = value ? panel.scrollHeight : 0;
    const run = panel.animate([{height:from+'px',opacity:from>0?1:0},{height:to+'px',opacity:value?1:0}],{duration:240,easing:'cubic-bezier(.22,.7,.25,1)',fill:'both'});
    animation = run;
    run.onfinish = () => {
      if(animation !== run) return;
      animation = null;
      card.open = value;
      run.cancel();
    };
  }
  summary.addEventListener('click',event=>{event.preventDefault();toggle(!expanded)});
  collapse.addEventListener('click',() => {
    toggle(false);
    summary.focus({preventScroll:true});
    summary.scrollIntoView({block:'start',behavior:'instant'});
  });
  card.addEventListener('toggle',()=>{if(!animation)paint(card.open)});
  paint(false);
  return card;
}
const selector = document.querySelector('#plan-selector');
for (const [index] of plans.entries()) selector.append(disclosure(index));

// Animate newly encountered cards once, without hiding content or changing layout.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const appear = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      appear.unobserve(entry.target);
      if (entry.target.animate && !entry.target.open) {
        entry.target.animate([
          { transform:'translateY(5px)', opacity:.92 },
          { transform:'translateY(0)', opacity:1 }
        ], {duration:220,easing:'ease-out'});
      }
    }
  }, {threshold:.08});
  for (const card of selector.children) appear.observe(card);
}


// Shared preliminary-booking quota. Edit seats.json after each confirmed booking.
const totalSeats = 15;
const seatCounter = document.querySelector('#seat-counter');
const seatValue = document.querySelector('#seat-value');
const seatLabel = document.querySelector('#seat-label');
const seatMeta = document.querySelector('#seat-meta');
const seatMeter = document.querySelector('#seat-meter');
const seatOccupied = document.querySelector('#seat-occupied');
const seatFree = document.querySelector('#seat-free');
const seatProgress = document.querySelector('#seat-progress');
function seatWord(n) {
  return n === 1 ? 'место' : n >= 2 && n <= 4 ? 'места' : 'мест';
}
function setEarlyPrices(active) {
  if(showEarly !== active) {
    showEarly = active;
    [...selector.children].forEach((card,index) => {
      card.querySelector('.plan-card-pricing').replaceWith(priceBlock(plans[index]));
    });
  }
  document.querySelector('#offer-info').hidden = !active;
}
function renderSeats(remaining) {
  if(!config.earlyBooking) {
    setEarlyPrices(false);
    seatCounter.hidden = true;
    return;
  }
  const valid = Number.isInteger(remaining) && remaining >= 0 && remaining <= totalSeats;
  const active = valid && remaining > 0;
  setEarlyPrices(active);
  seatCounter.hidden = false;
  seatCounter.removeAttribute('aria-busy');
  seatCounter.dataset.state = !valid ? 'unavailable' : active ? 'available' : 'closed';
  seatValue.hidden = !valid;
  seatProgress.hidden = !valid;
  if(!valid) {
    seatLabel.textContent = 'Данные о свободных местах временно недоступны';
    seatMeta.textContent = 'Уточните условия предварительной записи у менеджера.';
    return;
  }
  const occupied = totalSeats - remaining;
  seatValue.textContent = String(remaining);
  seatLabel.textContent = active ? seatWord(remaining) + ' по специальной цене' : 'Предварительная запись завершена';
  seatMeta.textContent = active ? 'из ' + totalSeats + ' доступных' : 'Все места по специальной цене заняты';
  seatMeter.max = totalSeats;
  seatMeter.value = occupied;
  seatMeter.setAttribute('aria-valuetext', occupied + ' из ' + totalSeats + ' мест занято');
  seatOccupied.textContent = occupied + ' из ' + totalSeats + ' занято';
  seatFree.textContent = remaining + ' свободно';
}
let seatRequest = 0;
async function refreshSeats() {
  if(!config.earlyBooking) { renderSeats(null); return; }
  const current = ++seatRequest;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch('seats.json', {cache:'no-store',signal:controller.signal});
    if(!response.ok) throw new Error('Seat count unavailable');
    const data = await response.json();
    if(current === seatRequest) renderSeats(data?.remaining);
  } catch {
    if(current === seatRequest) renderSeats(null);
  } finally { clearTimeout(timeout); }
}
refreshSeats();
window.addEventListener('pageshow', event => { if(event.persisted) refreshSeats(); });

const managerLink = document.querySelector('#manager-link');
if (managerLink && config.managerUrl.startsWith('https://')) {
  managerLink.href = config.managerUrl;
  managerLink.target = '_blank';
  managerLink.rel = 'noopener noreferrer';
  managerLink.removeAttribute('aria-disabled');
}

const socials = document.querySelector('#socials');
for (const social of config.socials) {
  if (!social.url?.startsWith('https://')) continue;
  const a = el('a', '', social.label);
  a.href = social.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  socials.append(a);
}
socials.hidden = !socials.childElementCount;

const cookie = document.querySelector('#cookie-banner');
const cookieKey = 'gurina-cookie-choice-v1';
function getStoredChoice() {
  try { return localStorage.getItem(cookieKey); } catch { return null; }
}
function saveChoice(choice) {
  try { localStorage.setItem(cookieKey, JSON.stringify({ choice, at: new Date().toISOString() })); } catch {}
  cookie.hidden = true;
}
cookie.hidden = !!getStoredChoice();
document.querySelector('#cookie-all').addEventListener('click', () => saveChoice('all'));
document.querySelector('#cookie-essential').addEventListener('click', () => saveChoice('essential'));
document.querySelector('#cookie-settings').addEventListener('click', () => {
  cookie.hidden = false;
  document.querySelector('#cookie-essential').focus();
});

// Reserve the visible cookie banner's height so the last controls remain reachable.
function syncCookieSpace() {
  const space = cookie.hidden ? 0 : Math.ceil(cookie.getBoundingClientRect().height + 24);
  document.documentElement.style.setProperty('--cookie-space', space + 'px');
}
if ('ResizeObserver' in window) new ResizeObserver(syncCookieSpace).observe(cookie);
if ('MutationObserver' in window) new MutationObserver(syncCookieSpace).observe(cookie,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('resize',syncCookieSpace,{passive:true});
syncCookieSpace();


