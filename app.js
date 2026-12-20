'use strict';

const config = {
  socials: [],
  managerUrl: 'https://t.me/OZGurina',
  earlyBooking: true // Set false when preliminary booking ends; regular prices remain.
};

const plans = [
  {
    id:'full',
    title:'Полное сопровождение',
    price:'15 000 ₽',
    early:'13 000 ₽',
    items:[
      "Расчёт БЖУ, его корректировка и составление тренировочного протокола регулируются исключительно Викторией",
      "Расчёт БЖУ и его корректировка под форму раз в 12–14 дней",
      "Ежедневная проверка дневника питания",
      "Ежедневная обратная связь",
      "Проверка техники с каждой тренировки",
      "Онлайн-растяжка 1 раз в неделю",
      "Видеоматериалы с техникой",
      "Корректировка техники и развёрнутая ежедневная обратная связь с каждой тренировки от закреплённого за Вами тренера под присмотром Виктории",
      "Прямые эфиры от Виктории 2 раза в месяц",
      "Ежемесячные челленджи с призами за лучший результат",
      "Полезные файлы, облегчающие внедрение рекомендаций в Вашу жизнь"
    ],
    highlight:"Всё сопровождение проходит в одном чате с закреплённым тренером под наблюдением Виктории"
  },
  {
    id:'light',
    title:'Сопровождение Лайт',
    price:'10 000 ₽',
    early:'8 000 ₽',
    items:[
      "Индивидуальный протокол под запрос",
      "Расчёт БЖУ и его корректировка под форму один раз в 14 дней",
      "Ежедневная обратная связь по возникающим вопросам",
      "Проверка техники 10–12 видео раз в неделю",
      "Онлайн-растяжка 1 раз в неделю",
      "Видеоматериалы с техникой",
      "Корректировка техники и развёрнутая обратная связь по видеоматериалам осуществляются закреплённым тренером с ограничением в 10 видео 1 раз в неделю",
      "Прямые эфиры от Виктории 2 раза в месяц",
      "Ежемесячные челленджи с призами за лучший результат",
      "Полезные файлы, облегчающие внедрение рекомендаций в Вашу жизнь",
      "Каждая корректировка БЖУ и составление тренировочного протокола под Ваши цели осуществляются Викторией лично через закреплённого за Вами тренера"
    ],
    no:[
      "Проверка и корректировка техники с каждой тренировки",
      "Ежедневная обратная связь по корректировке техники",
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
      "Ежедневная обратная связь от закреплённого тренера",
      "Онлайн-растяжка 1 раз в неделю",
      "Прямые эфиры от Виктории 2 раза в месяц",
      "Ежемесячные челленджи с призами за лучший результат",
      "Полезные файлы, облегчающие внедрение рекомендаций в Вашу жизнь",
      "Каждая корректировка БЖУ и рекомендаций от закреплённого тренера согласовываются с Викторией лично"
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
const orders = [[0,7,2,6,5,8,9,10],[10,6,2,1,5,4,7,8,9],[8,0,3,1,2,4,5,6,7]];
const sharedChat = "Общий чат единомышленников, где будут проходить прямые эфиры от Виктории, челленджи и общение друг с другом, а личная информация будет только в чате с тренерами";
const previewLines = [
  ["Виктория в чате","Техника каждой тренировки","Связь ежедневно"],
  ["Отчёт для Виктории","До 10 видео/нед.","Связь 2 раза/нед."],
  ["Тренировки 2 раза/нед.","Проверка дневника ежедневно","Связь ежедневно"]
];
// Each plan has its own manually maintained preliminary-booking quota.
const seatLimits = {full:15,light:15,home:10};
let seatCounts = {};
const seatViews = new Map();
document.querySelector('#offer-info').hidden = true;
function validSeatCount(plan, n) {
  return Number.isInteger(n) && n >= 0 && n <= seatLimits[plan.id];
}
function hasEarlyPrice(plan) {
  const n = seatCounts[plan.id];
  return config.earlyBooking && validSeatCount(plan,n) && n > 0;
}
function seatWord(n) {
  return n === 1 ? 'место' : n >= 2 && n <= 4 ? 'места' : 'мест';
}
function createSeatRing(plan) {
  const total = seatLimits[plan.id];
  const widget = el('span','seat-widget');
  widget.hidden = !config.earlyBooking;
  widget.setAttribute('role','img');
  widget.setAttribute('aria-label','Проверяем наличие мест');
  const ring = el('span','seat-ring');
  const bulbs = [];
  for(let i=0;i<total;i++) {
    const bulb = el('span','seat-bulb');
    const angle = -Math.PI/2 + i*2*Math.PI/total;
    bulb.style.setProperty('--x',(50+40*Math.cos(angle)).toFixed(3)+'%');
    bulb.style.setProperty('--y',(50+40*Math.sin(angle)).toFixed(3)+'%');
    bulb.style.setProperty('--delay',(i*42)+'ms');
    ring.append(bulb);
    bulbs.push(bulb);
  }
  const center = el('span','seat-center');
  const number = el('span','seat-count','—');
  const ratio = el('span','seat-ratio');
  const denominator = el('span','seat-total','/'+total);
  denominator.hidden = true;
  ratio.append(number,denominator);
  center.append(ratio);
  ring.append(center);
  const caption = el('span','seat-caption-label','Осталось свободных мест');
  widget.append(ring,caption);
  seatViews.set(plan.id,{widget,ring,number,denominator,caption,bulbs,introPlayed:false});
  return widget;
}
function feature(text, included = true) {
  const line = el('li', 'feature' + (included ? '' : ' excluded'));
  const mark = el('span', 'mark', included ? '✓' : '✕');
  mark.setAttribute('aria-label', included ? 'Входит' : 'Не входит');
  line.append(mark, el('span', 'feature-text', text));
  return line;
}
function priceBlock(plan) {
  const price = el('span', 'plan-card-pricing');
  if (hasEarlyPrice(plan) && plan.early) {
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
  const terms = orders[index].map(i=>plan.items[i]);
  if(plan.highlight) terms.splice(1,0,plan.highlight);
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
  const previewWrap = el('span','plan-preview-wrap');
  const previewBody = el('span','plan-preview-body');
  previewBody.append(preview,createSeatRing(plan));
  previewWrap.append(previewBody);
  summary.append(titleRow,previewWrap,status);
  const panel = el('div','disclosure-panel');
  const list = el('ul','plan-features');
  for(const text of terms) {
    list.append(feature(text));
    if(text === 'Ежемесячные челленджи с призами за лучший результат') list.append(feature(plan.id === 'full' ? sharedChat.replace('в чате с тренерами','в чате с закреплённым тренером и Викторией') : sharedChat));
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
    previewWrap.setAttribute('aria-hidden',String(value));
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


// Light only genuinely occupied places. Each ring plays once on entering the viewport.
function lightBulb(bulb,delay) {
  if(!bulb.animate) return;
  if(bulb.seatAnimation) bulb.seatAnimation.cancel();
  const run = bulb.animate([
    {filter:'brightness(.9)'},
    {filter:'brightness(1.08)',offset:.72},
    {filter:'brightness(1)'}
  ],{duration:200,delay,easing:'ease-out',fill:'backwards'});
  bulb.seatAnimation = run;
  run.onfinish = () => {if(bulb.seatAnimation === run) bulb.seatAnimation = null;};
}
function playSeatIntro(view) {
  if(view.introPlayed) return;
  view.introPlayed = true;
  view.widget.dataset.intro = 'true';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  view.bulbs.forEach((bulb,i) => {
    if(bulb.dataset.occupied === 'false' && view.widget.dataset.state === 'available') lightBulb(bulb,i*42);
  });
}
const seatIntroObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
    for(const entry of entries) {
      if(!entry.isIntersecting || entry.intersectionRatio < .6) continue;
      const view = [...seatViews.values()].find(v=>v.ring === entry.target);
      if(!view || view.widget.hidden || view.widget.dataset.state === 'unknown') continue;
      playSeatIntro(view);
      seatIntroObserver.unobserve(entry.target);
    }
  },{threshold:.6})
  : null;

// Public display only; no automatic sales tracking. Edit seats.json by hand.
function renderSeats(data) {
  const next = {};
  for(const plan of plans) {
    const n = data?.[plan.id];
    if(validSeatCount(plan,n)) next[plan.id] = n;
  }
  const previous = seatCounts;
  seatCounts = next;
  document.querySelector('#offer-info').hidden = !plans.some(hasEarlyPrice);
  [...selector.children].forEach((card,index) => {
    const plan = plans[index];
    const total = seatLimits[plan.id];
    const remaining = seatCounts[plan.id];
    const valid = validSeatCount(plan,remaining);
    const view = seatViews.get(plan.id);
    view.widget.hidden = !config.earlyBooking;
    view.widget.dataset.state = !valid ? 'unknown' : remaining === 0 ? 'closed' : 'available';
    view.number.textContent = valid ? String(remaining) : '—';
    view.denominator.hidden = !valid;
    view.caption.textContent = valid ? 'Осталось свободных мест' : 'Уточните наличие мест';
    view.widget.setAttribute('aria-label',valid
      ? 'Осталось '+remaining+' '+seatWord(remaining)+' со скидкой из '+total+'. Занято '+(total-remaining)+'.'
      : 'Количество мест со скидкой уточняйте у менеджера');
    view.bulbs.forEach((bulb,i) => {
      const wasOccupied = validSeatCount(plan,previous[plan.id]) && i < total-previous[plan.id];
      const occupied = valid && i < total-remaining;
      const changed = wasOccupied !== occupied;
      if(changed && bulb.seatAnimation) { bulb.seatAnimation.cancel(); bulb.seatAnimation = null; }
      bulb.dataset.occupied = String(occupied);
      if(view.introPlayed && changed && valid && !occupied && config.earlyBooking &&
        card.dataset.expanded !== 'true' && !document.hidden &&
        bulb.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        lightBulb(bulb,0);
      }
    });
    if(valid && config.earlyBooking && !view.introPlayed) {
      if(seatIntroObserver) seatIntroObserver.observe(view.ring);
      else if(!matchMedia('(prefers-reduced-motion: reduce)').matches) playSeatIntro(view);
    } else if(!valid || !config.earlyBooking) {
      if(seatIntroObserver) seatIntroObserver.unobserve(view.ring);
    }
    card.querySelector('.plan-card-pricing').replaceWith(priceBlock(plan));
  });
}
let seatRequest = 0;
async function refreshSeats() {
  if(!config.earlyBooking) { renderSeats(null); return; }
  const current = ++seatRequest;
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),8000);
  try {
    const response = await fetch('seats.json',{cache:'no-store',signal:controller.signal});
    if(!response.ok) throw new Error('Seat count unavailable');
    const data = await response.json();
    if(current === seatRequest) renderSeats(data);
  } catch {
    if(current === seatRequest) renderSeats(null);
  } finally {clearTimeout(timeout)}
}
refreshSeats();
window.addEventListener('pageshow',event=>{if(event.persisted)refreshSeats()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState === 'visible') refreshSeats()});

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


